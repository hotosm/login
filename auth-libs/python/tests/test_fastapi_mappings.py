"""Tests for the mapping helpers and the raw SQL admin router.

Both db styles (``databases`` and psycopg) run on an in-memory SQLite db, so
the SQL is really executed.
"""

import re
import sqlite3
from contextlib import asynccontextmanager
from datetime import datetime, timezone
from types import SimpleNamespace
from unittest.mock import patch

import pytest

fastapi = pytest.importorskip("fastapi")

from fastapi import FastAPI, HTTPException
from fastapi.testclient import TestClient

from hotosm_auth.config import AuthConfig
from hotosm_auth.models import HankoUser
from hotosm_auth_fastapi import (
    create_admin_mappings_router_psycopg,
    create_user_mapping,
    delete_user_mapping,
    get_app_user_id,
    get_hanko_user_id,
    get_mapped_user_id,
)
from hotosm_auth_fastapi.admin_routes_psycopg import _build_list_mappings_query
from hotosm_auth_fastapi.dependencies import get_current_user, init_auth
from hotosm_auth_fastapi.mappings import _NAMED_PARAM, SqlDb

SCHEMA = """
CREATE TABLE hanko_user_mappings (
    hanko_user_id TEXT NOT NULL,
    app_user_id TEXT NOT NULL,
    app_name TEXT NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT,
    PRIMARY KEY (hanko_user_id, app_name)
)
"""


def _sqlite():
    conn = sqlite3.connect(":memory:", check_same_thread=False)
    conn.create_function(
        "NOW", 0, lambda: datetime.now(timezone.utc).isoformat(), deterministic=False
    )
    conn.execute(SCHEMA)
    return conn


class FakeDatabases:
    """``databases.Database``-style db: :named params, ``values=`` kwarg."""

    def __init__(self):
        self.conn = _sqlite()

    def _run(self, query, values):
        return self.conn.execute(query, values)

    async def fetch_all(self, query, values=None):
        cur = self._run(query, values)
        names = [col[0] for col in cur.description]
        return [dict(zip(names, row, strict=True)) for row in cur.fetchall()]

    async def fetch_one(self, query, values=None):
        rows = await self.fetch_all(query, values)
        return rows[0] if rows else None

    async def fetch_val(self, query, values=None):
        row = self._run(query, values).fetchone()
        return row[0] if row else None

    async def execute(self, query, values=None):
        self._run(query, values)


class FakePsycopgCursor:
    def __init__(self, conn, log):
        self.conn = conn
        self.log = log
        self._cur = None

    async def execute(self, query, params):
        self.log.append(query)
        # Back to sqlite's :named style
        self._cur = self.conn.execute(re.sub(r"%\((\w+)\)s", r":\1", query), params)

    @property
    def description(self):
        return [SimpleNamespace(name=col[0]) for col in self._cur.description]

    async def fetchone(self):
        return self._cur.fetchone()

    async def fetchall(self):
        return self._cur.fetchall()


class FakePsycopg:
    """psycopg AsyncConnection-style db: ``cursor()`` and %(name)s params."""

    def __init__(self):
        self.conn = _sqlite()
        self.queries = []

    @asynccontextmanager
    async def cursor(self):
        yield FakePsycopgCursor(self.conn, self.queries)


@pytest.fixture(params=["databases", "psycopg"])
def db(request):
    return FakeDatabases() if request.param == "databases" else FakePsycopg()


def _make_user(user_id="hanko-1", email="a@example.com"):
    now = datetime.now(timezone.utc)
    return HankoUser(
        id=user_id, email=email, email_verified=True, created_at=now, updated_at=now
    )


class TestNamedParams:
    def test_converts_params_but_not_casts(self):
        query = "SELECT x FROM t WHERE a = :a AND u.id::text = :b_2"

        assert _NAMED_PARAM.sub(r"%(\1)s", query) == (
            "SELECT x FROM t WHERE a = %(a)s AND u.id::text = %(b_2)s"
        )

    async def test_psycopg_gets_pyformat_params(self):
        db = FakePsycopg()
        await get_app_user_id(db, "hanko-1", "tm")

        assert "%(hanko_user_id)s" in db.queries[0]
        assert ":hanko_user_id" not in db.queries[0]

    async def test_psycopg_dict_rows(self):
        class DictCursor(FakePsycopgCursor):
            async def fetchone(self):
                row = self._cur.fetchone()
                names = [col.name for col in self.description]
                return None if row is None else dict(zip(names, row, strict=True))

        class DictRowPsycopg(FakePsycopg):
            @asynccontextmanager
            async def cursor(self):
                yield DictCursor(self.conn, self.queries)

        db = DictRowPsycopg()
        await create_user_mapping("hanko-1", "7", db, "tm")

        assert await get_app_user_id(db, "hanko-1", "tm") == "7"
        row = await SqlDb(db).fetch_one(
            "SELECT app_user_id, app_name FROM hanko_user_mappings", {}
        )
        assert row == {"app_user_id": "7", "app_name": "tm"}


class TestMappingHelpers:
    async def test_lookups_without_mapping(self, db):
        assert await get_app_user_id(db, "hanko-1", "tm") is None
        assert await get_hanko_user_id(db, "7", "tm") is None

    async def test_create_lookup_delete(self, db):
        with patch("hotosm_auth_fastapi.mappings.log_auth_event") as log:
            await create_user_mapping("hanko-1", "7", db, "tm", email="a@example.com")

        log.assert_called_once_with(
            "MAPPING_CREATED",
            "tm",
            "hanko-1",
            email="a@example.com",
            app_user_id="7",
            source="manual",
        )
        assert await get_app_user_id(db, "hanko-1", "tm") == "7"
        assert await get_hanko_user_id(db, "7", "tm") == "hanko-1"
        # Other apps don't see it
        assert await get_app_user_id(db, "hanko-1", "fair") is None
        assert await get_hanko_user_id(db, "7", "fair") is None

        with patch("hotosm_auth_fastapi.mappings.log_auth_event") as log:
            await delete_user_mapping(
                db, "hanko-1", "tm", app_user_id="7", email="a@example.com"
            )

        log.assert_called_once_with(
            "MAPPING_DELETED", "tm", "hanko-1", email="a@example.com", app_user_id="7"
        )
        assert await get_app_user_id(db, "hanko-1", "tm") is None

    async def test_create_user_mapping_positional_args(self, db):
        await create_user_mapping("hanko-1", "7", db)

        assert await get_app_user_id(db, "hanko-1", "default") == "7"

    async def test_delete_only_touches_app(self, db):
        await create_user_mapping("hanko-1", "7", db, "tm")
        await create_user_mapping("hanko-1", "x", db, "fair")

        await delete_user_mapping(db, "hanko-1", "tm")

        assert await get_app_user_id(db, "hanko-1", "fair") == "x"


class TestGetMappedUserId:
    async def test_returns_existing(self, db):
        await create_user_mapping("hanko-1", "7", db, "tm")

        assert await get_mapped_user_id(_make_user(), db, "tm") == "7"

    async def test_raises_403_without_auto_create(self, db):
        with pytest.raises(HTTPException) as exc_info:
            await get_mapped_user_id(_make_user(), db, "tm", auto_create=False)

        assert exc_info.value.status_code == 403

    async def test_auto_creates(self, db):
        async def creator(conn, hanko_user):
            assert conn is db
            return "42"

        user_id = await get_mapped_user_id(
            _make_user(), db, "tm", user_creator_fn=creator
        )

        assert user_id == "42"
        assert await get_app_user_id(db, "hanko-1", "tm") == "42"

    async def test_auto_create_defaults_to_hanko_id(self, db):
        assert await get_mapped_user_id(_make_user(), db, "tm") == "hanko-1"


class TestListQuery:
    def test_user_table_identifiers_are_quoted(self):
        query = _build_list_mappings_query('us"ers', "username", "email", "id")

        assert 'LEFT JOIN "us""ers" u' in query
        assert 'u."username" AS app_username' in query
        assert 'u."id"::text' in query
        assert ":app_name" in query


def _admin_app(db, **router_kwargs):
    init_auth(
        AuthConfig(
            hanko_api_url="https://test.hanko.io",
            cookie_secret="x" * 40,
            admin_emails="admin@example.com",
        )
    )

    async def get_db():
        yield db

    app = FastAPI()
    app.include_router(
        create_admin_mappings_router_psycopg(get_db, app_name="tm", **router_kwargs),
        prefix="/api",
    )
    app.dependency_overrides[get_current_user] = lambda: _make_user(
        "admin", "admin@example.com"
    )
    return TestClient(app)


class TestAdminRouter:
    def test_crud(self, db):
        client = _admin_app(db)

        response = client.get("/api/admin/mappings")
        assert response.status_code == 200
        assert response.json() == {"items": [], "total": 0, "page": 1, "page_size": 50}

        response = client.post(
            "/api/admin/mappings", json={"hanko_user_id": "hanko-1", "app_user_id": "7"}
        )
        assert response.status_code == 201
        created = response.json()
        assert created["hanko_user_id"] == "hanko-1"
        assert created["app_user_id"] == "7"
        assert created["app_name"] == "tm"
        assert created["created_at"]
        assert created["updated_at"] is None

        response = client.post(
            "/api/admin/mappings", json={"hanko_user_id": "hanko-1", "app_user_id": "8"}
        )
        assert response.status_code == 409

        response = client.get("/api/admin/mappings/hanko-1")
        assert response.status_code == 200
        assert response.json() == created

        response = client.put("/api/admin/mappings/hanko-1", json={"app_user_id": "8"})
        assert response.status_code == 200
        assert response.json()["app_user_id"] == "8"
        assert response.json()["updated_at"]

        response = client.get("/api/admin/mappings?page=1&page_size=10")
        data = response.json()
        assert data["total"] == 1
        assert data["page_size"] == 10
        assert [item["app_user_id"] for item in data["items"]] == ["8"]
        assert data["items"][0]["app_username"] is None

        assert client.delete("/api/admin/mappings/hanko-1").status_code == 204
        assert client.delete("/api/admin/mappings/hanko-1").status_code == 404
        assert client.get("/api/admin/mappings/hanko-1").status_code == 404
        response = client.put("/api/admin/mappings/hanko-1", json={"app_user_id": "9"})
        assert response.status_code == 404

    def test_pagination(self, db):
        client = _admin_app(db)
        for i in range(3):
            client.post(
                "/api/admin/mappings",
                json={"hanko_user_id": f"hanko-{i}", "app_user_id": str(i)},
            )

        data = client.get("/api/admin/mappings?page=2&page_size=2").json()

        assert data["total"] == 3
        assert len(data["items"]) == 1

    def test_requires_admin(self, db):
        client = _admin_app(db)
        client.app.dependency_overrides[get_current_user] = lambda: _make_user()

        assert client.get("/api/admin/mappings").status_code == 403
