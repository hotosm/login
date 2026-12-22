"""Verified users: a list kept by Administrators and Account Managers."""

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.models import VerifiedUser


async def is_verified(db: AsyncSession, hanko_user_id: str) -> bool:
    """Return True if the user is on the verified list."""
    result = await db.execute(
        select(VerifiedUser.hanko_user_id).where(
            VerifiedUser.hanko_user_id == hanko_user_id
        )
    )
    return result.scalar_one_or_none() is not None
