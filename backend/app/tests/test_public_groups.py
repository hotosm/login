"""Integration tests for the public group directory (GET /api/public/groups)."""

from httpx import ASGITransport, AsyncClient

from app.db.database import get_db
from app.db.models import Group, GroupMembership
from app.main import app
from app.tests.conftest import USER_A

URL = "/api/public/groups"


async def _make_group(
    db,
    *,
    type: str,
    name: str,
    slug: str | None = None,
    is_public: bool = True,
    status: str = "approved",
    **extra,
) -> Group:
    group = Group(
        type=type,
        name=name,
        slug=slug or name.lower().replace(" ", "-"),
        status=status,
        is_public=is_public,
        created_by=USER_A.id,
        **extra,
    )
    db.add(group)
    await db.flush()
    db.add(GroupMembership(group_id=group.id, hanko_user_id=USER_A.id, role="owner"))
    await db.commit()
    return group


async def _seed_visibility(db) -> dict[str, Group]:
    """One group per visibility case."""
    return {
        "org": await _make_group(db, type="organization", name="Public Org"),
        "team": await _make_group(db, type="team", name="Public Team"),
        "pending_org": await _make_group(
            db, type="organization", name="Pending Org", status="pending"
        ),
        "rejected_org": await _make_group(
            db, type="organization", name="Rejected Org", status="rejected"
        ),
        "private_org": await _make_group(
            db, type="organization", name="Private Org", is_public=False
        ),
        "private_team": await _make_group(
            db, type="team", name="Private Team", is_public=False
        ),
    }


def _names(resp) -> set[str]:
    return {item["name"] for item in resp.json()["items"]}


# --- Auth -------------------------------------------------------------------


async def test_no_auth_required(db):
    await _make_group(db, type="team", name="Public Team")

    async def override_get_db():
        yield db

    # Only the DB is overridden: no current-user override, no cookies.
    app.dependency_overrides[get_db] = override_get_db
    try:
        async with AsyncClient(
            transport=ASGITransport(app=app), base_url="http://test"
        ) as anon:
            resp = await anon.get(URL)
    finally:
        app.dependency_overrides.clear()

    assert resp.status_code == 200, resp.text
    assert _names(resp) == {"Public Team"}


# --- Visibility -------------------------------------------------------------


async def test_lists_only_public_approved_orgs_and_public_teams(client, db):
    await _seed_visibility(db)
    resp = await client.get(URL)
    assert resp.status_code == 200, resp.text
    assert _names(resp) == {"Public Org", "Public Team"}
    assert resp.json()["total"] == 2


async def test_type_organization_filter(client, db):
    await _seed_visibility(db)
    resp = await client.get(URL, params={"type": "organization"})
    assert resp.status_code == 200, resp.text
    assert _names(resp) == {"Public Org"}
    assert {item["type"] for item in resp.json()["items"]} == {"organization"}


async def test_type_team_filter(client, db):
    await _seed_visibility(db)
    resp = await client.get(URL, params={"type": "team"})
    assert resp.status_code == 200, resp.text
    assert _names(resp) == {"Public Team"}
    assert {item["type"] for item in resp.json()["items"]} == {"team"}


async def test_invalid_type_is_rejected(client, db):
    await _seed_visibility(db)
    resp = await client.get(URL, params={"type": "foo"})
    assert resp.status_code == 422, resp.text


# --- q ----------------------------------------------------------------------


async def test_q_matches_name_case_insensitively(client, db):
    await _make_group(db, type="organization", name="Haiti Mappers")
    await _make_group(db, type="team", name="Lima Team")
    resp = await client.get(URL, params={"q": "hAiTi"})
    assert resp.status_code == 200, resp.text
    assert _names(resp) == {"Haiti Mappers"}


async def test_q_does_not_leak_hidden_groups(client, db):
    await _seed_visibility(db)
    resp = await client.get(URL, params={"q": "org"})
    assert resp.status_code == 200, resp.text
    assert _names(resp) == {"Public Org"}


async def test_q_without_match_returns_empty_page(client, db):
    await _seed_visibility(db)
    resp = await client.get(URL, params={"q": "nothing-matches"})
    assert resp.status_code == 200, resp.text
    body = resp.json()
    assert body["items"] == []
    assert body["total"] == 0


async def test_q_treats_percent_and_underscore_literally(client, db):
    await _make_group(db, type="team", name="100% Mappers", slug="pct")
    await _make_group(db, type="team", name="100 Mappers", slug="no-pct")
    await _make_group(db, type="team", name="Team_A", slug="underscore")
    await _make_group(db, type="team", name="TeamXA", slug="no-underscore")

    resp = await client.get(URL, params={"q": "%"})
    assert _names(resp) == {"100% Mappers"}

    resp = await client.get(URL, params={"q": "_"})
    assert _names(resp) == {"Team_A"}

    resp = await client.get(URL, params={"q": "m_a"})
    assert _names(resp) == {"Team_A"}


# --- Pending name -----------------------------------------------------------


async def test_org_with_pending_name_is_listed_with_current_name(client, db):
    await _make_group(
        db, type="organization", name="ADF Haiti", pending_name="Renamed Org"
    )
    resp = await client.get(URL)
    assert resp.status_code == 200, resp.text
    assert _names(resp) == {"ADF Haiti"}

    resp = await client.get(URL, params={"q": "Renamed"})
    assert resp.json()["items"] == []
    assert resp.json()["total"] == 0


# --- ids --------------------------------------------------------------------


async def test_ids_limits_to_those_groups(client, db):
    groups = await _seed_visibility(db)
    extra = await _make_group(db, type="team", name="Another Team")
    resp = await client.get(URL, params=[("ids", groups["org"].id), ("ids", extra.id)])
    assert resp.status_code == 200, resp.text
    assert {item["id"] for item in resp.json()["items"]} == {
        groups["org"].id,
        extra.id,
    }
    assert resp.json()["total"] == 2


async def test_ids_omits_private_and_unapproved_groups(client, db):
    groups = await _seed_visibility(db)
    resp = await client.get(
        URL, params=[("ids", group.id) for group in groups.values()]
    )
    assert resp.status_code == 200, resp.text
    assert {item["id"] for item in resp.json()["items"]} == {
        groups["org"].id,
        groups["team"].id,
    }


async def test_ids_unknown_id_is_omitted(client, db):
    groups = await _seed_visibility(db)
    resp = await client.get(
        URL, params=[("ids", groups["team"].id), ("ids", "does-not-exist")]
    )
    assert resp.status_code == 200, resp.text
    assert [item["id"] for item in resp.json()["items"]] == [groups["team"].id]


async def test_ids_limit_of_100_is_enforced(client, db):
    group = await _make_group(db, type="team", name="Public Team")
    ids = [group.id] + [f"missing-{i}" for i in range(99)]

    resp = await client.get(URL, params=[("ids", i) for i in ids])
    assert resp.status_code == 200, resp.text
    assert resp.json()["total"] == 1

    resp = await client.get(URL, params=[("ids", i) for i in ids + ["one-too-many"]])
    assert resp.status_code == 422, resp.text


# --- Pagination -------------------------------------------------------------


async def test_pagination_is_stable_and_reports_total(client, db):
    # Mixed case: ordering is by lower(name).
    for name in ["delta", "Alpha", "charlie", "Bravo", "echo"]:
        await _make_group(db, type="team", name=name)
    await _make_group(db, type="team", name="hidden", is_public=False)

    resp = await client.get(URL, params={"page": 1, "page_size": 2})
    assert resp.status_code == 200, resp.text
    body = resp.json()
    assert [item["name"] for item in body["items"]] == ["Alpha", "Bravo"]
    assert (body["total"], body["page"], body["page_size"]) == (5, 1, 2)

    resp = await client.get(URL, params={"page": 2, "page_size": 2})
    assert [item["name"] for item in resp.json()["items"]] == ["charlie", "delta"]

    resp = await client.get(URL, params={"page": 3, "page_size": 2})
    assert [item["name"] for item in resp.json()["items"]] == ["echo"]


async def test_page_out_of_range_is_empty_with_total(client, db):
    await _seed_visibility(db)
    resp = await client.get(URL, params={"page": 5, "page_size": 2})
    assert resp.status_code == 200, resp.text
    body = resp.json()
    assert body["items"] == []
    assert (body["total"], body["page"], body["page_size"]) == (2, 5, 2)


async def test_default_pagination(client, db):
    await _make_group(db, type="team", name="Public Team")
    body = (await client.get(URL)).json()
    assert (body["page"], body["page_size"]) == (1, 20)


async def test_page_size_bounds_are_enforced(client):
    assert (await client.get(URL, params={"page_size": 100})).status_code == 200
    assert (await client.get(URL, params={"page_size": 101})).status_code == 422
    assert (await client.get(URL, params={"page_size": 0})).status_code == 422
    assert (await client.get(URL, params={"page": 0})).status_code == 422


# --- Response shape ---------------------------------------------------------


async def test_response_shape_has_no_private_fields(client, db):
    await _make_group(
        db,
        type="organization",
        name="Public Org",
        contact_email="contact@org.test",
        website="https://org.test",
        description="Private-ish details",
        avatar_key="avatars/org.png",
    )
    await _make_group(db, type="team", name="Public Team")

    resp = await client.get(URL)
    assert resp.status_code == 200, resp.text
    body = resp.json()
    assert set(body) == {"items", "total", "page", "page_size"}
    for item in body["items"]:
        assert set(item) == {"id", "type", "slug", "name", "avatar_url"}
    assert "contact@org.test" not in resp.text
    assert "approved" not in resp.text

    by_name = {item["name"]: item for item in body["items"]}
    org = by_name["Public Org"]
    assert org["type"] == "organization"
    assert org["slug"] == "public-org"
    assert f"/api/groups/{org['id']}/avatar?v=" in org["avatar_url"]
    assert by_name["Public Team"]["avatar_url"] is None
