"""Tests for HOT verification of organizations and the moderation list filters."""

from app.db.models import AccountManager, GroupMembership
from app.tests.conftest import ADMIN, USER_A, USER_B, USER_C, USER_D


async def _create_org(client, auth, name="ADF Haiti", approve=True):
    """Create an organization owned by USER_A, approved by default."""
    auth["user"] = USER_A
    resp = await client.post("/api/groups", json={"type": "organization", "name": name})
    assert resp.status_code == 201
    org = resp.json()
    auth["user"] = ADMIN
    if approve:
        resp = await client.post(f"/api/admin/organizations/{org['id']}/approve")
        assert resp.status_code == 204
    return org


async def _is_verified(client, auth, org_id):
    auth["user"] = USER_A
    resp = await client.get(f"/api/groups/{org_id}")
    auth["user"] = ADMIN
    return resp.json()["is_verified"]


async def _notifications_of(client, auth, user, type):
    auth["user"] = user
    resp = await client.get("/api/me/notifications")
    assert resp.status_code == 200
    return [item for item in resp.json() if item["type"] == type]


async def test_verify_and_unverify(client, auth):
    org = await _create_org(client, auth)

    resp = await client.post(f"/api/admin/organizations/{org['id']}/verify")
    assert resp.status_code == 204
    assert await _is_verified(client, auth, org["id"]) is True

    resp = await client.post(f"/api/admin/organizations/{org['id']}/unverify")
    assert resp.status_code == 204
    assert await _is_verified(client, auth, org["id"]) is False


async def test_verify_requires_account_manager(client, auth):
    org = await _create_org(client, auth)

    auth["user"] = USER_B  # not admin, not account manager
    resp = await client.post(f"/api/admin/organizations/{org['id']}/verify")
    assert resp.status_code == 403

    auth["user"] = ADMIN
    await client.post(f"/api/admin/organizations/{org['id']}/verify")
    auth["user"] = USER_B
    resp = await client.post(f"/api/admin/organizations/{org['id']}/unverify")
    assert resp.status_code == 403


async def test_account_manager_from_table_can_verify(client, auth, db):
    org = await _create_org(client, auth)
    db.add(AccountManager(hanko_user_id=USER_B.id, granted_by=ADMIN.id))
    await db.commit()

    auth["user"] = USER_B
    resp = await client.post(f"/api/admin/organizations/{org['id']}/verify")
    assert resp.status_code == 204


async def test_cannot_verify_unapproved_organization(client, auth):
    org = await _create_org(client, auth, approve=False)

    resp = await client.post(f"/api/admin/organizations/{org['id']}/verify")
    assert resp.status_code == 400
    assert await _is_verified(client, auth, org["id"]) is False


async def test_cannot_verify_twice(client, auth):
    org = await _create_org(client, auth)
    await client.post(f"/api/admin/organizations/{org['id']}/verify")

    resp = await client.post(f"/api/admin/organizations/{org['id']}/verify")
    assert resp.status_code == 409


async def test_cannot_unverify_unverified_organization(client, auth):
    org = await _create_org(client, auth)

    resp = await client.post(f"/api/admin/organizations/{org['id']}/unverify")
    assert resp.status_code == 400


async def test_verify_and_unverify_notify_owners_and_managers_but_not_actor(
    client, auth, db
):
    org = await _create_org(client, auth)  # USER_A is the owner
    db.add_all(
        [
            GroupMembership(
                group_id=org["id"], hanko_user_id=USER_C.id, role="manager"
            ),
            GroupMembership(group_id=org["id"], hanko_user_id=ADMIN.id, role="manager"),
            GroupMembership(group_id=org["id"], hanko_user_id=USER_D.id, role="member"),
        ]
    )
    await db.commit()

    for action, type in (("verify", "org_verified"), ("unverify", "org_unverified")):
        auth["user"] = ADMIN
        resp = await client.post(f"/api/admin/organizations/{org['id']}/{action}")
        assert resp.status_code == 204

        for recipient in (USER_A, USER_C):
            items = await _notifications_of(client, auth, recipient, type)
            assert len(items) == 1
            assert items[0]["data"] == {
                "group_id": org["id"],
                "group_name": "ADF Haiti",
            }
        assert await _notifications_of(client, auth, ADMIN, type) == []
        assert await _notifications_of(client, auth, USER_D, type) == []


async def test_reject_drops_verification(client, auth):
    org = await _create_org(client, auth)
    await client.post(f"/api/admin/organizations/{org['id']}/verify")

    resp = await client.post(
        f"/api/admin/organizations/{org['id']}/reject", json={"reason": "fraud"}
    )
    assert resp.status_code == 204
    assert await _is_verified(client, auth, org["id"]) is False

    # Approving it again doesn't bring the verification back.
    await client.post(f"/api/admin/organizations/{org['id']}/approve")
    assert await _is_verified(client, auth, org["id"]) is False


async def test_approve_name_change_keeps_verification(client, auth):
    org = await _create_org(client, auth)
    await client.post(f"/api/admin/organizations/{org['id']}/verify")

    auth["user"] = USER_A
    resp = await client.post(
        f"/api/groups/{org['id']}/name-change", json={"name": "ADF New"}
    )
    assert resp.status_code == 200
    auth["user"] = ADMIN
    resp = await client.post(f"/api/admin/organizations/{org['id']}/approve-name")
    assert resp.status_code == 204

    assert await _is_verified(client, auth, org["id"]) is True


async def test_list_filters_by_verified_and_counts_every_status(client, auth):
    verified = await _create_org(client, auth, name="Verified Org")
    await client.post(f"/api/admin/organizations/{verified['id']}/verify")
    approved = await _create_org(client, auth, name="Approved Org")
    pending = await _create_org(client, auth, name="Pending Org", approve=False)
    rejected = await _create_org(client, auth, name="Rejected Org")
    await client.post(f"/api/admin/organizations/{rejected['id']}/reject", json={})

    resp = await client.get("/api/admin/organizations?verified=true")
    assert resp.status_code == 200
    body = resp.json()
    assert [item["id"] for item in body["items"]] == [verified["id"]]
    assert body["counts"] == {
        "all": 1,
        "needs_review": 0,
        "approved": 1,
        "rejected": 0,
    }

    resp = await client.get("/api/admin/organizations?verified=false")
    body = resp.json()
    assert {item["id"] for item in body["items"]} == {
        approved["id"],
        pending["id"],
        rejected["id"],
    }
    assert body["counts"] == {
        "all": 3,
        "needs_review": 1,
        "approved": 1,
        "rejected": 1,
    }

    # The status filter narrows the items, not the counts.
    resp = await client.get("/api/admin/organizations?verified=false&status=approved")
    body = resp.json()
    assert [item["id"] for item in body["items"]] == [approved["id"]]
    assert body["total"] == 1
    assert body["counts"]["all"] == 3


async def test_list_counts_without_filters(client, auth):
    await _create_org(client, auth, name="Approved Org")
    await _create_org(client, auth, name="Pending Org", approve=False)

    resp = await client.get("/api/admin/organizations")
    assert resp.json()["counts"] == {
        "all": 2,
        "needs_review": 1,
        "approved": 1,
        "rejected": 0,
    }
