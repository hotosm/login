"""Schemas for the verified users list (admins and account managers)."""

from datetime import datetime

from pydantic import BaseModel


class VerifiedUserCreate(BaseModel):
    """Add a user to the verified list by their HOT account email."""

    email: str


class VerifiedUserItem(BaseModel):
    """A verified user with display labels resolved for the admin view."""

    hanko_user_id: str
    name: str | None = None
    email: str | None = None
    picture_url: str | None = None
    public_slug: str | None = None
    verified_by_name: str | None = None
    verified_at: datetime


class VerifiedUserListResponse(BaseModel):
    """A page of verified users."""

    items: list[VerifiedUserItem]
    total: int
    page: int
    page_size: int
