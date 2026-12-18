"""Create verified_users table.

Revision ID: 012
Revises: 011
Create Date: 2026-12-17

"""

from collections.abc import Sequence

import sqlalchemy as sa

from alembic import op

# revision identifiers, used by Alembic.
revision: str = "012"
down_revision: str | None = "011"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    """Create verified_users table."""
    op.create_table(
        "verified_users",
        sa.Column("hanko_user_id", sa.String(36), primary_key=True),
        sa.Column("verified_by", sa.String(36), nullable=False),
        sa.Column(
            "verified_at",
            sa.DateTime(timezone=True),
            nullable=False,
            server_default=sa.func.now(),
        ),
    )


def downgrade() -> None:
    """Drop verified_users table."""
    op.drop_table("verified_users")
