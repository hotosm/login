"""Account-manager and administrator endpoints.

Account managers approve/reject organizations and moderate their names.
Administrators (env allowlist) grant/revoke the account-manager role.
"""

import logging
from datetime import datetime, timezone
from typing import Annotated

from fastapi import (
    APIRouter,
    BackgroundTasks,
    HTTPException,
    Query,
    Response,
    status,
)
from pydantic import BaseModel
from sqlalchemy import case, func, or_, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.authz import (
    DB as _DB,
)
from app.core.authz import (
    AccountManagerUser,
    AdminUser,
    get_roles,
)
from app.core.authz import (
    CurrentUser as _CurrentUser,
)
from app.core.config import settings
from app.db.models import AccountManager, Group
from app.schemas.groups import AdminOrganizationListResponse, OrganizationStatusCounts
from app.services import groups_service, hanko_lookup, notifications_service
from app.services.email import send_email

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/admin", tags=["Organizations Admin"])
me_router = APIRouter(prefix="/api/me", tags=["Me"])

CurrentUser = _CurrentUser
DB = _DB


def _org_link(group: Group) -> str:
    base = (settings.frontend_url or "").rstrip("/")
    return f"{base}/app/org/{group.slug}"


async def _send_owner_email_safe(*, to: str, subject: str, body: str) -> None:
    """BackgroundTask: notify an org owner, never raise."""
    try:
        await send_email(to=[to], subject=subject, text_body=body)
    except Exception:
        logger.exception("Failed to send org moderation email to %s", to)


async def _notify_owner(
    background_tasks: BackgroundTasks,
    group: Group,
    *,
    approved: bool,
    reason: str | None = None,
) -> None:
    """Email the org's owner about an approval/rejection decision."""
    email = await hanko_lookup.user_id_to_email(group.created_by)
    if not email:
        return
    if approved:
        subject = f"[HOT] Your organization {group.name} was approved"
        body = (
            f"Good news! Your organization '{group.name}' has been approved.\n\n"
            f"You can now invite members from its page:\n{_org_link(group)}"
        )
    else:
        subject = f"[HOT] Your organization {group.name} was not approved"
        body = f"Your organization request '{group.name}' was not approved."
        if reason:
            body += f"\n\nReason: {reason}"
    background_tasks.add_task(
        _send_owner_email_safe, to=email, subject=subject, body=body
    )


async def _notify_org_managers(
    db: AsyncSession,
    group: Group,
    notification_type: str,
    data: dict,
    exclude_id: str,
) -> None:
    """Notify the org's owners and managers in-app, skipping the acting user."""
    for recipient_id in await groups_service.manager_ids(db, group.id):
        if recipient_id == exclude_id:
            continue
        await notifications_service.create(
            db, recipient_id=recipient_id, type=notification_type, data=data
        )


class RejectRequest(BaseModel):
    """Optional reason when rejecting an organization."""

    reason: str | None = None


class AccountManagerResponse(BaseModel):
    """An account-manager grant record."""

    hanko_user_id: str
    granted_by: str
    granted_at: datetime

    model_config = {"from_attributes": True}


# --- Roles (for the frontend to gate the Users/Organizations tabs) ---------


@me_router.get("/roles")
async def get_my_roles(user: CurrentUser, db: DB) -> dict[str, bool]:
    """Return the current user's platform roles."""
    return await get_roles(user, db)


# --- Organization moderation (account managers) ----------------------------


# Everything awaiting a moderator: new requests plus approved orgs whose name
# change is still staged.
_NEEDS_REVIEW = or_(Group.status == "pending", Group.pending_name.isnot(None))


def _filter_conditions(search: str | None, verified: bool | None) -> list:
    """Conditions shared by the list and its tab counts (everything but status)."""
    conditions = [Group.type == "organization"]
    if verified is True:
        conditions.append(Group.verified_at.isnot(None))
    elif verified is False:
        conditions.append(Group.verified_at.is_(None))
    if search:
        escaped = search.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_")
        conditions.append(Group.name.ilike(f"%{escaped}%", escape="\\"))
    return conditions


async def _status_counts(
    db: AsyncSession, conditions: list
) -> OrganizationStatusCounts:
    """Count every status tab in one query."""

    def count_where(condition):
        return func.coalesce(func.sum(case((condition, 1), else_=0)), 0)

    result = await db.execute(
        select(
            func.count(),
            count_where(_NEEDS_REVIEW),
            count_where(Group.status == "approved"),
            count_where(Group.status == "rejected"),
        )
        .select_from(Group)
        .where(*conditions)
    )
    all_, needs_review, approved, rejected = result.one()
    return OrganizationStatusCounts(
        all=int(all_),
        needs_review=int(needs_review),
        approved=int(approved),
        rejected=int(rejected),
    )


@router.get("/organizations", response_model=AdminOrganizationListResponse)
async def list_organizations(
    admin: AccountManagerUser,
    db: DB,
    status_filter: Annotated[str | None, Query(alias="status")] = None,
    pending_action: Annotated[bool, Query()] = False,
    verified: Annotated[bool | None, Query()] = None,
    search: Annotated[str | None, Query()] = None,
    page: Annotated[int, Query(ge=1)] = 1,
    page_size: Annotated[int, Query(ge=1, le=100)] = 50,
) -> AdminOrganizationListResponse:
    """List organizations for moderation (optionally filtered by status/name).

    Ordered by: needs review (pending or staged name change), approved,
    rejected; newest first within each group. ``counts`` holds every status
    tab's total under the same search and verified filters.
    """
    base_conditions = _filter_conditions(search, verified)
    conditions = list(base_conditions)
    if pending_action:
        conditions.append(_NEEDS_REVIEW)
    elif status_filter:
        conditions.append(Group.status == status_filter)

    total_result = await db.execute(
        select(func.count()).select_from(Group).where(*conditions)
    )
    total = int(total_result.scalar_one())

    rank = case(
        (_NEEDS_REVIEW, 0),
        (Group.status == "approved", 1),
        (Group.status == "rejected", 2),
        else_=3,
    )
    result = await db.execute(
        select(Group)
        .where(*conditions)
        .order_by(rank.asc(), Group.created_at.desc(), Group.id.asc())
        .limit(page_size)
        .offset((page - 1) * page_size)
    )
    groups = list(result.scalars().all())
    # Moderators need to know who asked, so resolve identities for the page.
    creators = await groups_service.creator_labels(db, [g.created_by for g in groups])
    items = [
        groups_service.serialize_group(g, creator=creators.get(g.created_by))
        for g in groups
    ]
    return AdminOrganizationListResponse(
        items=items,
        total=total,
        page=page,
        page_size=page_size,
        counts=await _status_counts(db, base_conditions),
    )


async def _load_org_or_404(db: AsyncSession, group_id: str) -> Group:
    group = await groups_service.get_group(db, group_id)
    if group is None or group.type != "organization":
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Organization not found",
        )
    return group


@router.post(
    "/organizations/{group_id}/approve", status_code=status.HTTP_204_NO_CONTENT
)
async def approve_organization(
    group_id: str,
    admin: AccountManagerUser,
    db: DB,
    background_tasks: BackgroundTasks,
) -> Response:
    """Approve a pending (or previously rejected) organization."""
    group = await _load_org_or_404(db, group_id)
    group.status = "approved"
    await notifications_service.create(
        db,
        recipient_id=group.created_by,
        type="org_approved",
        data={"group_id": group.id, "group_name": group.name},
    )
    await db.commit()
    await _notify_owner(background_tasks, group, approved=True)
    return Response(status_code=status.HTTP_204_NO_CONTENT)


@router.post("/organizations/{group_id}/reject", status_code=status.HTTP_204_NO_CONTENT)
async def reject_organization(
    group_id: str,
    payload: RejectRequest,
    admin: AccountManagerUser,
    db: DB,
    background_tasks: BackgroundTasks,
) -> Response:
    """Reject an organization request."""
    group = await _load_org_or_404(db, group_id)
    group.status = "rejected"
    # Only approved orgs can be verified, so rejecting drops the verification.
    group.verified_at = None
    group.verified_by = None
    await notifications_service.create(
        db,
        recipient_id=group.created_by,
        type="org_rejected",
        data={
            "group_id": group.id,
            "group_name": group.name,
            "reason": payload.reason,
        },
    )
    await db.commit()
    await _notify_owner(background_tasks, group, approved=False, reason=payload.reason)
    return Response(status_code=status.HTTP_204_NO_CONTENT)


@router.post(
    "/organizations/{group_id}/approve-name", status_code=status.HTTP_204_NO_CONTENT
)
async def approve_name_change(
    group_id: str, admin: AccountManagerUser, db: DB
) -> Response:
    """Apply an organization's pending name change and regenerate its slug."""
    group = await _load_org_or_404(db, group_id)
    if not group.pending_name:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No pending name change",
        )
    group.name = group.pending_name
    group.slug = await groups_service.generate_unique_slug(
        db, group.type, group.pending_name
    )
    group.pending_name = None
    await _notify_org_managers(
        db,
        group,
        "org_name_approved",
        {
            "group_id": group.id,
            "group_name": group.name,
            "new_name": group.name,
        },
        exclude_id=admin.id,
    )
    await db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)


@router.post(
    "/organizations/{group_id}/reject-name", status_code=status.HTTP_204_NO_CONTENT
)
async def reject_name_change(
    group_id: str, admin: AccountManagerUser, db: DB
) -> Response:
    """Discard an organization's pending name change, keeping the current one."""
    group = await _load_org_or_404(db, group_id)
    if not group.pending_name:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No pending name change",
        )
    rejected_name = group.pending_name
    group.pending_name = None
    await _notify_org_managers(
        db,
        group,
        "org_name_rejected",
        {
            "group_id": group.id,
            "group_name": group.name,
            "rejected_name": rejected_name,
        },
        exclude_id=admin.id,
    )
    await db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)


@router.post("/organizations/{group_id}/verify", status_code=status.HTTP_204_NO_CONTENT)
async def verify_organization(
    group_id: str, admin: AccountManagerUser, db: DB
) -> Response:
    """Mark an approved organization as verified by HOT."""
    group = await _load_org_or_404(db, group_id)
    if group.status != "approved":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Only approved organizations can be verified",
        )
    if group.verified_at is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Organization is already verified",
        )
    group.verified_at = datetime.now(timezone.utc)
    group.verified_by = admin.id
    await _notify_org_managers(
        db,
        group,
        "org_verified",
        {"group_id": group.id, "group_name": group.name},
        exclude_id=admin.id,
    )
    await db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)


@router.post(
    "/organizations/{group_id}/unverify", status_code=status.HTTP_204_NO_CONTENT
)
async def unverify_organization(
    group_id: str, admin: AccountManagerUser, db: DB
) -> Response:
    """Remove an organization's HOT verification."""
    group = await _load_org_or_404(db, group_id)
    if group.verified_at is None:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Organization is not verified",
        )
    group.verified_at = None
    group.verified_by = None
    await _notify_org_managers(
        db,
        group,
        "org_unverified",
        {"group_id": group.id, "group_name": group.name},
        exclude_id=admin.id,
    )
    await db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)


class NamePayload(BaseModel):
    """Direct name override by an account manager."""

    name: str


@router.patch("/organizations/{group_id}/name", status_code=status.HTTP_204_NO_CONTENT)
async def set_organization_name(
    group_id: str, payload: NamePayload, admin: AccountManagerUser, db: DB
) -> Response:
    """Set an organization's name directly (account manager)."""
    group = await _load_org_or_404(db, group_id)
    group.name = payload.name
    group.slug = await groups_service.generate_unique_slug(db, group.type, payload.name)
    group.pending_name = None
    await db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)


# --- Account-manager role management (administrators only) -----------------


@router.get("/account-managers", response_model=list[AccountManagerResponse])
async def list_account_managers(
    admin: AdminUser, db: DB
) -> list[AccountManagerResponse]:
    """List all account managers."""
    result = await db.execute(
        select(AccountManager).order_by(AccountManager.granted_at.desc())
    )
    return [
        AccountManagerResponse.model_validate(am, from_attributes=True)
        for am in result.scalars().all()
    ]


@router.put("/account-managers/{hanko_user_id}", status_code=status.HTTP_204_NO_CONTENT)
async def grant_account_manager(
    hanko_user_id: str, admin: AdminUser, db: DB
) -> Response:
    """Grant the account-manager role to a user."""
    existing = await db.execute(
        select(AccountManager).where(AccountManager.hanko_user_id == hanko_user_id)
    )
    if existing.scalar_one_or_none() is None:
        db.add(AccountManager(hanko_user_id=hanko_user_id, granted_by=admin.id))
        await db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)


@router.delete(
    "/account-managers/{hanko_user_id}", status_code=status.HTTP_204_NO_CONTENT
)
async def revoke_account_manager(
    hanko_user_id: str, admin: AdminUser, db: DB
) -> Response:
    """Revoke the account-manager role from a user."""
    result = await db.execute(
        select(AccountManager).where(AccountManager.hanko_user_id == hanko_user_id)
    )
    am = result.scalar_one_or_none()
    if am is not None:
        await db.delete(am)
        await db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)
