"""Add verified_at and verified_by to groups.

Revision ID: 013
Revises: 012
Create Date: 2026-12-18

"""

from collections.abc import Sequence

import sqlalchemy as sa

from alembic import op

# revision identifiers, used by Alembic.
revision: str = "013"
down_revision: str | None = "012"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    """Add the organization verification columns to groups."""
    op.add_column(
        "groups",
        sa.Column("verified_at", sa.DateTime(timezone=True), nullable=True),
    )
    op.add_column("groups", sa.Column("verified_by", sa.String(36), nullable=True))


def downgrade() -> None:
    """Drop the organization verification columns from groups."""
    op.drop_column("groups", "verified_by")
    op.drop_column("groups", "verified_at")
