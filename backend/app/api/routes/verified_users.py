"""Verified users list, kept by Administrators and Account Managers."""

from typing import Annotated

from fastapi import APIRouter, HTTPException, Query, Response, status
from sqlalchemy import func, or_, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.authz import DB, AccountManagerUser
from app.db.models import UserProfile, VerifiedUser
from app.schemas.verified_users import (
    VerifiedUserCreate,
    VerifiedUserItem,
    VerifiedUserListResponse,
)
from app.services import groups_service, hanko_lookup, notifications_service

router = APIRouter(prefix="/api/admin", tags=["Verified Users"])


async def _matching_user_ids(db: AsyncSession, search: str) -> list[str]:
    """Ids whose profile name or Hanko email contains ``search``."""
    escaped = search.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_")
    pattern = f"%{escaped}%"
    full_name = (
        func.coalesce(UserProfile.first_name, "")
        + " "
        + func.coalesce(UserProfile.last_name, "")
    )
    result = await db.execute(
        select(UserProfile.hanko_user_id).where(
            or_(
                UserProfile.first_name.ilike(pattern, escape="\\"),
                UserProfile.last_name.ilike(pattern, escape="\\"),
                full_name.ilike(pattern, escape="\\"),
            )
        )
    )
    by_name = set(result.scalars().all())
    by_email = set(await hanko_lookup.search_user_ids_by_email(search))
    return list(by_name | by_email)


async def _profile_fields(
    db: AsyncSession, user_ids: list[str]
) -> dict[str, tuple[str | None, str | None]]:
    """Picture and public profile slug of the given users, in one query.

    The slug is only returned for public profiles.
    """
    if not user_ids:
        return {}
    result = await db.execute(
        select(
            UserProfile.hanko_user_id,
            UserProfile.picture_url,
            UserProfile.slug,
            UserProfile.is_public,
        ).where(UserProfile.hanko_user_id.in_(user_ids))
    )
    return {
        user_id: (picture_url, slug if is_public else None)
        for user_id, picture_url, slug, is_public in result.all()
    }


async def _serialize(
    db: AsyncSession, rows: list[VerifiedUser]
) -> list[VerifiedUserItem]:
    """Build list items, resolving every name, email and profile in one batch."""
    ids = [r.hanko_user_id for r in rows] + [r.verified_by for r in rows]
    labels = await groups_service.creator_labels(db, ids)
    profiles = await _profile_fields(db, [r.hanko_user_id for r in rows])
    items = []
    for row in rows:
        user = labels.get(row.hanko_user_id) or groups_service.CreatorLabel()
        by = labels.get(row.verified_by) or groups_service.CreatorLabel()
        picture_url, public_slug = profiles.get(row.hanko_user_id, (None, None))
        items.append(
            VerifiedUserItem(
                hanko_user_id=row.hanko_user_id,
                name=user.name,
                email=user.email,
                picture_url=picture_url,
                public_slug=public_slug,
                verified_by_name=by.name or by.username or by.email,
                verified_at=row.verified_at,
            )
        )
    return items


async def _get_verified(db: AsyncSession, hanko_user_id: str) -> VerifiedUser | None:
    result = await db.execute(
        select(VerifiedUser).where(VerifiedUser.hanko_user_id == hanko_user_id)
    )
    return result.scalar_one_or_none()


@router.get("/verified-users", response_model=VerifiedUserListResponse)
async def list_verified_users(
    admin: AccountManagerUser,
    db: DB,
    search: Annotated[str | None, Query()] = None,
    page: Annotated[int, Query(ge=1)] = 1,
    page_size: Annotated[int, Query(ge=1, le=100)] = 50,
) -> VerifiedUserListResponse:
    """List verified users, newest first, optionally filtered by name or email."""
    conditions = []
    if search:
        ids = await _matching_user_ids(db, search)
        conditions.append(VerifiedUser.hanko_user_id.in_(ids))

    total_result = await db.execute(
        select(func.count()).select_from(VerifiedUser).where(*conditions)
    )
    total = int(total_result.scalar_one())

    result = await db.execute(
        select(VerifiedUser)
        .where(*conditions)
        .order_by(VerifiedUser.verified_at.desc(), VerifiedUser.hanko_user_id.asc())
        .limit(page_size)
        .offset((page - 1) * page_size)
    )
    items = await _serialize(db, list(result.scalars().all()))
    return VerifiedUserListResponse(
        items=items, total=total, page=page, page_size=page_size
    )


@router.post(
    "/verified-users",
    response_model=VerifiedUserItem,
    status_code=status.HTTP_201_CREATED,
)
async def add_verified_user(
    payload: VerifiedUserCreate, admin: AccountManagerUser, db: DB
) -> VerifiedUserItem:
    """Verify the HOT account that owns ``email``."""
    user_id = await hanko_lookup.email_to_user_id(payload.email.strip().lower())
    if not user_id:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No HOT account found with that email",
        )
    if await _get_verified(db, user_id) is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="This user is already verified",
        )
    row = VerifiedUser(hanko_user_id=user_id, verified_by=admin.id)
    db.add(row)
    await notifications_service.create(
        db, recipient_id=user_id, type="user_verified", data={}
    )
    await db.commit()
    await db.refresh(row)
    return (await _serialize(db, [row]))[0]


@router.delete(
    "/verified-users/{hanko_user_id}", status_code=status.HTTP_204_NO_CONTENT
)
async def remove_verified_user(
    hanko_user_id: str, admin: AccountManagerUser, db: DB
) -> Response:
    """Remove a user from the verified list."""
    row = await _get_verified(db, hanko_user_id)
    if row is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User is not verified",
        )
    await db.delete(row)
    await notifications_service.create(
        db, recipient_id=hanko_user_id, type="user_unverified", data={}
    )
    await db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)
