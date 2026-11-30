"""Tests for the request auth helpers usable outside FastAPI dependencies."""

import hashlib
from datetime import datetime, timezone
from unittest.mock import AsyncMock, patch

import httpx
import pytest

fastapi = pytest.importorskip("fastapi")

from fastapi import HTTPException
from fastapi.security import HTTPAuthorizationCredentials
from starlette.requests import Request

from hotosm_auth.config import AuthConfig
from hotosm_auth.exceptions import TokenExpiredError, TokenInvalidError
from hotosm_auth.models import HankoUser
from hotosm_auth_fastapi import dependencies
from hotosm_auth_fastapi.dependencies import (
    authenticate_token,
    get_cookie_token,
    get_current_user,
    get_current_user_optional,
    get_jwt_validator,
    init_auth,
)

APP_ORIGIN = "https://tasks.hotosm.org"
JWT = "header.payload.signature"


def _make_config():
    return AuthConfig(
        hanko_api_url="https://test.hanko.io",
        cookie_secret="x" * 40,
        cookie_domain=".test.local",
    )


def _make_user(user_id="user-123"):
    now = datetime.now(timezone.utc)
    return HankoUser(
        id=user_id,
        email="test@example.com",
        email_verified=True,
        created_at=now,
        updated_at=now,
    )


def _request(method="GET", origin=None, cookie="jwt-cookie", authorization=None):
    headers = []
    if origin:
        headers.append((b"origin", origin.encode()))
    if cookie:
        headers.append((b"cookie", f"hanko={cookie}".encode()))
    if authorization:
        headers.append((b"authorization", authorization.encode()))
    return Request({"type": "http", "method": method, "headers": headers})


def _bearer(token):
    return HTTPAuthorizationCredentials(scheme="Bearer", credentials=token)


class TestGetCookieToken:
    def test_no_origins_configured_accepts_any_request(self):
        init_auth(_make_config())

        assert get_cookie_token(_request("POST", origin="https://evil.org")) == (
            "jwt-cookie"
        )

    @pytest.mark.parametrize(
        ("method", "origin", "expected"),
        [
            ("GET", None, "jwt-cookie"),
            ("HEAD", None, "jwt-cookie"),
            ("POST", None, None),
            ("DELETE", None, None),
            ("POST", APP_ORIGIN, "jwt-cookie"),
            ("POST", APP_ORIGIN + "/", "jwt-cookie"),
            ("GET", "https://evil.hotosm.org", None),
            ("POST", "https://evil.hotosm.org", None),
        ],
    )
    def test_origin_check(self, method, origin, expected):
        init_auth(_make_config(), cookie_origins=[APP_ORIGIN + "/", " "])

        assert get_cookie_token(_request(method, origin=origin)) == expected

    def test_no_cookie(self):
        init_auth(_make_config(), cookie_origins=[APP_ORIGIN])

        assert get_cookie_token(_request(cookie=None)) is None

    def test_empty_list_only_allows_reads_without_origin(self):
        init_auth(_make_config(), cookie_origins=[])

        assert get_cookie_token(_request("GET")) == "jwt-cookie"
        assert get_cookie_token(_request("GET", origin=APP_ORIGIN)) is None


class TestAuthenticateToken:
    async def test_jwt_uses_validator(self):
        init_auth(_make_config())
        user = _make_user()

        with patch.object(
            get_jwt_validator(), "validate_token", new_callable=AsyncMock
        ) as validate:
            validate.return_value = user
            assert await authenticate_token(JWT) is user

        validate.assert_awaited_once_with(JWT)

    async def test_jwt_errors_propagate(self):
        init_auth(_make_config())

        with patch.object(
            get_jwt_validator(), "validate_token", new_callable=AsyncMock
        ) as validate:
            validate.side_effect = TokenExpiredError("JWT token has expired")
            with pytest.raises(TokenExpiredError):
                await authenticate_token(JWT)

    async def test_pat_without_resolver_is_invalid(self):
        init_auth(_make_config())

        with pytest.raises(TokenInvalidError):
            await authenticate_token("opaque-token")

    async def test_pat_resolved_with_hash_and_app_name(self):
        user = _make_user()
        resolver = AsyncMock(return_value=user)
        init_auth(_make_config(), app_name="tm", pat_resolver=resolver)

        assert await authenticate_token("opaque-token") is user

        token_hash = hashlib.sha256(b"opaque-token").hexdigest()
        resolver.assert_awaited_once_with(token_hash, "tm")

    async def test_unknown_pat_is_invalid(self):
        resolver = AsyncMock(return_value=None)
        init_auth(_make_config(), app_name="tm", pat_resolver=resolver)

        with pytest.raises(TokenInvalidError):
            await authenticate_token("opaque-token")

    async def test_pat_network_error_is_invalid(self):
        resolver = AsyncMock(side_effect=httpx.ConnectError("login down"))
        init_auth(_make_config(), app_name="tm", pat_resolver=resolver)

        with pytest.raises(TokenInvalidError):
            await authenticate_token("opaque-token")

    async def test_no_pat_cache_by_default(self):
        resolver = AsyncMock(return_value=_make_user())
        init_auth(_make_config(), app_name="tm", pat_resolver=resolver)

        await authenticate_token("opaque-token")
        await authenticate_token("opaque-token")

        assert resolver.await_count == 2


class TestPatCache:
    async def test_caches_until_ttl(self):
        resolver = AsyncMock(return_value=_make_user())
        init_auth(
            _make_config(), app_name="tm", pat_resolver=resolver, pat_cache_ttl=60
        )

        with patch("hotosm_auth_fastapi.dependencies.time.monotonic") as now:
            now.return_value = 1000
            await authenticate_token("opaque-token")
            now.return_value = 1059
            await authenticate_token("opaque-token")
            assert resolver.await_count == 1

            now.return_value = 1061
            await authenticate_token("opaque-token")
            assert resolver.await_count == 2

    async def test_failures_are_not_cached(self):
        resolver = AsyncMock(side_effect=[None, _make_user()])
        init_auth(
            _make_config(), app_name="tm", pat_resolver=resolver, pat_cache_ttl=60
        )

        with pytest.raises(TokenInvalidError):
            await authenticate_token("opaque-token")
        assert (await authenticate_token("opaque-token")).id == "user-123"

    async def test_cache_is_bounded(self):
        resolver = AsyncMock(side_effect=lambda h, app: _make_user(h))
        init_auth(
            _make_config(), app_name="tm", pat_resolver=resolver, pat_cache_ttl=60
        )

        with patch.object(dependencies, "PAT_CACHE_MAX_SIZE", 3):
            for i in range(5):
                await authenticate_token(f"token-{i}")

            assert len(dependencies._pat_cache) == 3
            # The oldest ones were dropped
            await authenticate_token("token-0")
            assert resolver.await_count == 6
            await authenticate_token("token-4")
            assert resolver.await_count == 6

    async def test_expired_entries_are_dropped_first(self):
        resolver = AsyncMock(side_effect=lambda h, app: _make_user(h))
        init_auth(
            _make_config(), app_name="tm", pat_resolver=resolver, pat_cache_ttl=60
        )

        with (
            patch.object(dependencies, "PAT_CACHE_MAX_SIZE", 2),
            patch("hotosm_auth_fastapi.dependencies.time.monotonic") as now,
        ):
            now.return_value = 1000
            await authenticate_token("old")
            now.return_value = 1050
            await authenticate_token("recent")
            now.return_value = 1070
            await authenticate_token("new")

        assert len(dependencies._pat_cache) == 2
        cached = {user.id for user, _ in dependencies._pat_cache.values()}
        assert cached == {
            hashlib.sha256(b"recent").hexdigest(),
            hashlib.sha256(b"new").hexdigest(),
        }

    async def test_init_auth_clears_cache(self):
        resolver = AsyncMock(return_value=_make_user())
        init_auth(
            _make_config(), app_name="tm", pat_resolver=resolver, pat_cache_ttl=60
        )
        await authenticate_token("opaque-token")

        init_auth(
            _make_config(), app_name="tm", pat_resolver=resolver, pat_cache_ttl=60
        )

        assert dependencies._pat_cache == {}


class TestGetCurrentUserWithHelpers:
    async def test_cookie_origin_check_applies(self):
        init_auth(_make_config(), cookie_origins=[APP_ORIGIN])
        request = _request("POST", origin="https://evil.hotosm.org", cookie=JWT)

        with pytest.raises(HTTPException) as exc_info:
            await get_current_user(request, get_jwt_validator(), None)

        assert exc_info.value.status_code == 401
        assert exc_info.value.detail == "Not authenticated"
        assert await get_current_user_optional(request, get_jwt_validator(), None) is (
            None
        )

    async def test_bearer_skips_cookie_origin_check(self):
        init_auth(_make_config(), cookie_origins=[APP_ORIGIN])
        user = _make_user()
        request = _request("POST", origin="https://evil.hotosm.org", cookie=None)
        validator = get_jwt_validator()

        with patch.object(
            validator, "validate_token", new_callable=AsyncMock
        ) as validate:
            validate.return_value = user
            assert await get_current_user(request, validator, _bearer(JWT)) is user

    async def test_pat_network_error_is_401(self):
        resolver = AsyncMock(side_effect=httpx.ReadTimeout("slow"))
        init_auth(_make_config(), app_name="tm", pat_resolver=resolver)

        with pytest.raises(HTTPException) as exc_info:
            await get_current_user(
                _request(cookie=None), get_jwt_validator(), _bearer("opaque")
            )

        assert exc_info.value.status_code == 401
        assert exc_info.value.detail == "Not authenticated"

    async def test_optional_resolves_pat(self):
        user = _make_user()
        init_auth(
            _make_config(), app_name="tm", pat_resolver=AsyncMock(return_value=user)
        )

        result = await get_current_user_optional(
            _request(cookie=None), get_jwt_validator(), _bearer("opaque")
        )

        assert result is user
