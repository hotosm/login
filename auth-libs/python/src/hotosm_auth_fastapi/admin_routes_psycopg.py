"""FastAPI admin routes for managing user mappings with raw SQL.

Same endpoints as admin_routes.py, but without SQLAlchemy. ``get_db`` can
yield a psycopg AsyncConnection or a ``databases`` Database/Connection.

Usage:
    from fastapi import FastAPI
    from hotosm_auth import AuthConfig
    from hotosm_auth_fastapi import init_auth, create_admin_mappings_router_psycopg
    from app.db.database import get_db

    app = FastAPI()

    # Initialize auth
    config = AuthConfig.from_env()
    init_auth(config)

    # Create and register admin router
    admin_router = create_admin_mappings_router_psycopg(get_db, app_name="drone-tm")
    app.include_router(admin_router)
"""

from typing import Annotated, Any, Callable

from fastapi import APIRouter, Depends, HTTPException, Query, status

from hotosm_auth.logger import get_logger
from hotosm_auth.schemas.admin import (
    MappingCreate,
    MappingListResponse,
    MappingResponse,
    MappingUpdate,
)
from hotosm_auth_fastapi.admin import AdminUser
from hotosm_auth_fastapi.mappings import SqlDb, quote_ident

logger = get_logger(__name__)

_MAPPING_COLUMNS = "hanko_user_id, app_user_id, app_name, created_at, updated_at"


def _build_list_mappings_query(
    user_table: str | None,
    user_name_column: str,
    user_email_column: str,
    user_id_column: str,
) -> str:
    """Build SQL query for listing mappings with optional user enrichment."""
    if user_table:
        # Identifiers come from the app config and are quoted
        return f"""
            SELECT
                m.hanko_user_id,
                m.app_user_id,
                m.app_name,
                m.created_at,
                m.updated_at,
                u.{quote_ident(user_name_column)} AS app_username,
                u.{quote_ident(user_email_column)} AS app_email
            FROM hanko_user_mappings m
            LEFT JOIN {quote_ident(user_table)} u
                ON m.app_user_id = u.{quote_ident(user_id_column)}::text
            WHERE m.app_name = :app_name
            ORDER BY m.created_at DESC
            LIMIT :limit OFFSET :offset
            """  # noqa: S608

    return """
        SELECT hanko_user_id, app_user_id, app_name, created_at, updated_at,
               NULL as app_username, NULL as app_email
        FROM hanko_user_mappings
        WHERE app_name = :app_name
        ORDER BY created_at DESC
        LIMIT :limit OFFSET :offset
    """


def create_admin_mappings_router_psycopg(  # noqa: C901, PLR0915, CCR001
    get_db: Callable,
    app_name: str = "default",
    user_table: str | None = None,
    user_id_column: str = "id",
    user_name_column: str = "name",
    user_email_column: str = "email",
) -> APIRouter:
    """Create an admin router for managing user mappings (raw SQL version).

    This factory function creates a FastAPI router with endpoints
    for CRUD operations on the hanko_user_mappings table.

    Args:
        get_db: FastAPI dependency that yields a psycopg AsyncConnection or a
            ``databases`` Database/Connection.
        app_name: Application name to filter mappings by (default: "default")
        user_table: Optional table name for user enrichment (e.g., "users")
        user_id_column: Column name for user ID in user_table (default: "id")
        user_name_column: Column name for username in user_table (default: "name")
        user_email_column: Column name for email in user_table (default: "email")

    Returns:
        APIRouter: Router with admin endpoints
    """
    router = APIRouter(prefix="/admin", tags=["Admin"])
    db_dep = Annotated[Any, Depends(get_db)]

    @router.get("/mappings", response_model=MappingListResponse)
    async def list_mappings(
        admin: AdminUser,
        db: db_dep,
        page: int = Query(1, ge=1, description="Page number"),
        page_size: int = Query(50, ge=1, le=100, description="Items per page"),
    ) -> MappingListResponse:
        """List all user mappings (paginated)."""
        sql_db = SqlDb(db)
        offset = (page - 1) * page_size

        total = await sql_db.fetch_val(
            "SELECT COUNT(*) FROM hanko_user_mappings WHERE app_name = :app_name",
            {"app_name": app_name},
        )
        query = _build_list_mappings_query(
            user_table,
            user_name_column,
            user_email_column,
            user_id_column,
        )
        rows = await sql_db.fetch_all(
            query, {"app_name": app_name, "limit": page_size, "offset": offset}
        )
        items = [MappingResponse(**row) for row in rows]

        logger.info(f"Admin {admin.email} listed mappings (page={page}, total={total})")

        return MappingListResponse(
            items=items,
            total=total or 0,
            page=page,
            page_size=page_size,
        )

    @router.get("/mappings/{hanko_user_id}", response_model=MappingResponse)
    async def get_mapping(
        hanko_user_id: str,
        admin: AdminUser,
        db: db_dep,
    ) -> MappingResponse:
        """Get a single user mapping by Hanko user ID."""
        row = await SqlDb(db).fetch_one(
            f"""
            SELECT {_MAPPING_COLUMNS}
            FROM hanko_user_mappings
            WHERE hanko_user_id = :hanko_user_id AND app_name = :app_name
            """,  # noqa: S608
            {"hanko_user_id": hanko_user_id, "app_name": app_name},
        )

        if not row:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Mapping not found for hanko_user_id: {hanko_user_id}",
            )

        logger.info(f"Admin {admin.email} retrieved mapping {hanko_user_id}")

        return MappingResponse(**row)

    @router.post(
        "/mappings", response_model=MappingResponse, status_code=status.HTTP_201_CREATED
    )
    async def create_mapping(
        data: MappingCreate,
        admin: AdminUser,
        db: db_dep,
    ) -> MappingResponse:
        """Create a new user mapping."""
        sql_db = SqlDb(db)
        values = {"hanko_user_id": data.hanko_user_id, "app_name": app_name}

        exists = await sql_db.fetch_val(
            """
            SELECT 1 FROM hanko_user_mappings
            WHERE hanko_user_id = :hanko_user_id AND app_name = :app_name
            """,
            values,
        )
        if exists:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail=(
                    f"Mapping already exists for hanko_user_id: {data.hanko_user_id}"
                ),
            )

        row = await sql_db.fetch_one(
            f"""
            INSERT INTO hanko_user_mappings (
                hanko_user_id, app_user_id, app_name, created_at
            )
            VALUES (:hanko_user_id, :app_user_id, :app_name, NOW())
            RETURNING {_MAPPING_COLUMNS}
            """,  # noqa: S608
            {**values, "app_user_id": data.app_user_id},
        )

        logger.info(
            "Admin %s created mapping: %s -> %s",
            admin.email,
            data.hanko_user_id,
            data.app_user_id,
        )

        return MappingResponse(**row)

    @router.put("/mappings/{hanko_user_id}", response_model=MappingResponse)
    async def update_mapping(
        hanko_user_id: str,
        data: MappingUpdate,
        admin: AdminUser,
        db: db_dep,
    ) -> MappingResponse:
        """Update an existing user mapping."""
        row = await SqlDb(db).fetch_one(
            f"""
            UPDATE hanko_user_mappings
            SET app_user_id = :app_user_id, updated_at = NOW()
            WHERE hanko_user_id = :hanko_user_id AND app_name = :app_name
            RETURNING {_MAPPING_COLUMNS}
            """,  # noqa: S608
            {
                "app_user_id": data.app_user_id,
                "hanko_user_id": hanko_user_id,
                "app_name": app_name,
            },
        )

        if not row:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Mapping not found for hanko_user_id: {hanko_user_id}",
            )

        logger.info(
            "Admin %s updated mapping: %s -> %s",
            admin.email,
            hanko_user_id,
            data.app_user_id,
        )

        return MappingResponse(**row)

    @router.delete("/mappings/{hanko_user_id}", status_code=status.HTTP_204_NO_CONTENT)
    async def delete_mapping(
        hanko_user_id: str,
        admin: AdminUser,
        db: db_dep,
    ) -> None:
        """Delete a user mapping."""
        deleted = await SqlDb(db).fetch_val(
            """
            DELETE FROM hanko_user_mappings
            WHERE hanko_user_id = :hanko_user_id AND app_name = :app_name
            RETURNING hanko_user_id
            """,
            {"hanko_user_id": hanko_user_id, "app_name": app_name},
        )

        if not deleted:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Mapping not found for hanko_user_id: {hanko_user_id}",
            )

        logger.info(f"Admin {admin.email} deleted mapping: {hanko_user_id}")

    return router
