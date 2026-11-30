"""Helpers for the shared ``hanko_user_mappings`` table.

They take a psycopg ``AsyncConnection`` or a ``databases``-style object
(``Database`` or ``Connection``, anything with ``fetch_val``/``execute``).
"""

import re
from collections.abc import Mapping
from typing import Any, Optional

from hotosm_auth.logger import get_logger, log_auth_event

logger = get_logger(__name__)

_NAMED_PARAM = re.compile(r"(?<![:\w]):(\w+)")


def quote_ident(name: str) -> str:
    """Quote a SQL identifier (table or column name)."""
    return '"' + name.replace('"', '""') + '"'


class SqlDb:
    """Runs SQL with ``:named`` params on psycopg or ``databases``.

    Rows come back as dicts.
    """

    def __init__(self, db: Any):
        """Wrap a psycopg AsyncConnection or a databases Database/Connection."""
        self._db = db
        self._is_databases = hasattr(db, "fetch_val")

    async def fetch_all(self, query: str, values: dict) -> list[dict]:
        """Return all rows."""
        if self._is_databases:
            rows = await self._db.fetch_all(query, values=values)
            return [{key: row[key] for key in row} for row in rows]
        async with self._db.cursor() as cur:
            await cur.execute(_NAMED_PARAM.sub(r"%(\1)s", query), values)
            rows = await cur.fetchall()
            names = [col.name for col in cur.description]
        return [_psycopg_row(row, names) for row in rows]

    async def fetch_one(self, query: str, values: dict) -> Optional[dict]:
        """Return the first row, or None."""
        if self._is_databases:
            row = await self._db.fetch_one(query, values=values)
            return None if row is None else {key: row[key] for key in row}
        async with self._db.cursor() as cur:
            await cur.execute(_NAMED_PARAM.sub(r"%(\1)s", query), values)
            row = await cur.fetchone()
            if row is None:
                return None
            return _psycopg_row(row, [col.name for col in cur.description])

    async def fetch_val(self, query: str, values: dict) -> Any:
        """Return the first column of the first row, or None."""
        if self._is_databases:
            return await self._db.fetch_val(query, values=values)
        async with self._db.cursor() as cur:
            await cur.execute(_NAMED_PARAM.sub(r"%(\1)s", query), values)
            row = await cur.fetchone()
        if row is None:
            return None
        return next(iter(row.values())) if isinstance(row, Mapping) else row[0]

    async def execute(self, query: str, values: dict) -> None:
        """Run a statement without reading rows."""
        if self._is_databases:
            await self._db.execute(query, values=values)
            return
        async with self._db.cursor() as cur:
            await cur.execute(_NAMED_PARAM.sub(r"%(\1)s", query), values)


def _psycopg_row(row: Any, names: list[str]) -> dict:
    # Rows are tuples unless the connection has a dict row_factory
    return dict(row) if isinstance(row, Mapping) else dict(zip(names, row, strict=True))


async def get_app_user_id(db: Any, hanko_user_id: str, app_name: str) -> Optional[str]:
    """App user ID mapped to a Hanko user, or None."""
    return await SqlDb(db).fetch_val(
        """
        SELECT app_user_id FROM hanko_user_mappings
        WHERE hanko_user_id = :hanko_user_id AND app_name = :app_name
        """,
        {"hanko_user_id": hanko_user_id, "app_name": app_name},
    )


async def get_hanko_user_id(db: Any, app_user_id: str, app_name: str) -> Optional[str]:
    """Hanko user ID mapped to an app user, or None."""
    return await SqlDb(db).fetch_val(
        """
        SELECT hanko_user_id FROM hanko_user_mappings
        WHERE app_user_id = :app_user_id AND app_name = :app_name
        """,
        {"app_user_id": app_user_id, "app_name": app_name},
    )


async def insert_mapping(
    db: Any, hanko_user_id: str, app_user_id: str, app_name: str
) -> None:
    """Insert a mapping row, without logging."""
    await SqlDb(db).execute(
        """
        INSERT INTO hanko_user_mappings (
            hanko_user_id, app_user_id, app_name, created_at
        )
        VALUES (:hanko_user_id, :app_user_id, :app_name, NOW())
        """,
        {
            "hanko_user_id": hanko_user_id,
            "app_user_id": app_user_id,
            "app_name": app_name,
        },
    )


async def create_user_mapping(
    hanko_user_id: str,
    app_user_id: str,
    db_conn: Any,
    app_name: str = "default",
    *,
    email: Optional[str] = None,
) -> None:
    """Create a mapping entry explicitly."""
    await insert_mapping(db_conn, hanko_user_id, app_user_id, app_name)

    logger.info(
        f"Manually created mapping: {hanko_user_id} -> {app_user_id} ({app_name})"
    )
    log_auth_event(
        "MAPPING_CREATED",
        app_name,
        hanko_user_id,
        email=email,
        app_user_id=app_user_id,
        source="manual",
    )


async def delete_user_mapping(
    db: Any,
    hanko_user_id: str,
    app_name: str,
    *,
    app_user_id: Optional[str] = None,
    email: Optional[str] = None,
) -> None:
    """Delete the mapping of a Hanko user. app_user_id and email are for the log."""
    await SqlDb(db).execute(
        """
        DELETE FROM hanko_user_mappings
        WHERE hanko_user_id = :hanko_user_id AND app_name = :app_name
        """,
        {"hanko_user_id": hanko_user_id, "app_name": app_name},
    )
    logger.info(f"Deleted mapping: {hanko_user_id} ({app_name})")
    log_auth_event(
        "MAPPING_DELETED",
        app_name,
        hanko_user_id,
        email=email,
        app_user_id=app_user_id,
    )
