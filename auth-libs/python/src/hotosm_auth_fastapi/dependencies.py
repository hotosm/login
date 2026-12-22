"""FastAPI authentication dependencies and helpers."""

import hashlib
import time
from collections.abc import Awaitable, Callable
from datetime import datetime
from typing import Annotated, Any, Optional

import httpx
from fastapi import Depends, HTTPException, Request, Response, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from hotosm_auth.config import AuthConfig
from hotosm_auth.crypto import CookieCrypto
from hotosm_auth.exceptions import (
    AuthenticationError,
    CookieDecryptionError,
    TokenExpiredError,
    TokenInvalidError,
)
from hotosm_auth.jwt_validator import JWTValidator
from hotosm_auth.logger import get_logger, log_auth_event
from hotosm_auth.models import HankoUser, OSMConnection
from hotosm_auth_fastapi.mappings import (
    create_user_mapping,  # noqa: F401 (was defined here, kept importable)
    get_app_user_id,
    insert_mapping,
)

logger = get_logger(__name__)

PatResolver = Callable[[str, str], Awaitable[Optional[HankoUser]]]

# Global instances (set by init_auth)
_config: Optional[AuthConfig] = None
_jwt_validator: Optional[JWTValidator] = None
_cookie_crypto: Optional[CookieCrypto] = None
_pat_resolver: Optional[PatResolver] = None
_app_name: Optional[str] = None
_cookie_origins: Optional[set[str]] = None
_pat_cache_ttl: float = 0
_pat_cache: dict[str, tuple[HankoUser, float]] = {}
PAT_CACHE_MAX_SIZE = 1000

# Security scheme for Swagger UI
bearer_scheme = HTTPBearer(auto_error=False)


def init_auth(  # noqa: PLR0913
    config: AuthConfig,
    *,
    app_name: Optional[str] = None,
    pat_resolver: Optional[PatResolver] = None,
    cookie_origins: Optional[list[str]] = None,
    pat_cache_ttl: float = 0,
) -> None:
    """Initialize module-level auth dependencies for the app.

    Args:
        config: Auth configuration (Hanko URL, cookie secret, etc.).
        app_name: Identifier for this project (e.g. "fair", "drone-tm").
            Required when pat_resolver is provided.
        pat_resolver: Async callable(token_hash, app_name) -> HankoUser | None.
            If provided, opaque bearer tokens are resolved via this function
            instead of being rejected as invalid JWTs.
        cookie_origins: Origins (e.g. "https://tasks.hotosm.org") allowed to
            authenticate with the ``hanko`` cookie. The cookie is shared by all
            *.hotosm.org sites, so with this set a request with another Origin,
            or a write without Origin, ignores the cookie (CSRF check).
            None (default) accepts the cookie from anywhere.
        pat_cache_ttl: Seconds to cache resolved API tokens. A revoked token
            keeps working this long. 0 (default) disables the cache.
    """
    global _config, _jwt_validator, _cookie_crypto, _pat_resolver, _app_name
    global _cookie_origins, _pat_cache_ttl

    if pat_resolver and not app_name:
        raise ValueError("app_name is required when pat_resolver is provided")

    _config = config
    _jwt_validator = JWTValidator(config)
    _cookie_crypto = CookieCrypto(config.cookie_secret)
    _pat_resolver = pat_resolver
    _app_name = app_name
    _cookie_origins = (
        None
        if cookie_origins is None
        else {o.strip().rstrip("/") for o in cookie_origins if o.strip()}
    )
    _pat_cache_ttl = pat_cache_ttl
    _pat_cache.clear()


def get_config() -> AuthConfig:
    """Get authentication configuration (dependency)."""
    if _config is None:
        raise RuntimeError("Auth not initialized. Call init_auth() at startup.")
    return _config


def get_jwt_validator() -> JWTValidator:
    """Get JWT validator (dependency)."""
    if _jwt_validator is None:
        raise RuntimeError("Auth not initialized. Call init_auth() at startup.")
    return _jwt_validator


def get_cookie_crypto() -> CookieCrypto:
    """Get cookie crypto (dependency)."""
    if _cookie_crypto is None:
        raise RuntimeError("Auth not initialized. Call init_auth() at startup.")
    return _cookie_crypto


def _cookie_allowed(conn: Any) -> bool:
    if _cookie_origins is None:
        return True
    # Browsers send Origin on cross-origin requests and on writes
    origin = conn.headers.get("origin")
    if origin is None:
        return conn.scope.get("method") in ("GET", "HEAD")
    return origin.rstrip("/") in _cookie_origins


def get_cookie_token(conn: Any) -> Optional[str]:
    """Token from the ``hanko`` cookie, if the origin check passes.

    Takes any Starlette ``Request`` or ``HTTPConnection``. See ``cookie_origins``
    in ``init_auth``.
    """
    if not _cookie_allowed(conn):
        return None
    return conn.cookies.get("hanko")


async def get_token_from_request(
    request: Request,
    credentials: Annotated[
        Optional[HTTPAuthorizationCredentials], Depends(bearer_scheme)
    ],
) -> Optional[str]:
    """Extract JWT token from Authorization header or cookie."""
    # Try Authorization header first
    if credentials and credentials.scheme.lower() == "bearer":
        return credentials.credentials

    return get_cookie_token(request)


def _looks_like_jwt(token: str) -> bool:
    """Heuristic: JWTs have three base64 segments separated by dots."""
    parts = token.split(".")
    return len(parts) == 3 and all(parts)


def _cached_pat_user(token_hash: str) -> Optional[HankoUser]:
    cached = _pat_cache.get(token_hash)
    if cached is None:
        return None
    if cached[1] > time.monotonic():
        return cached[0]
    del _pat_cache[token_hash]
    return None


def _cache_pat_user(token_hash: str, user: HankoUser) -> None:
    now = time.monotonic()
    if len(_pat_cache) >= PAT_CACHE_MAX_SIZE:
        for key in [k for k, (_, expires) in _pat_cache.items() if expires <= now]:
            del _pat_cache[key]
    if len(_pat_cache) >= PAT_CACHE_MAX_SIZE:
        # Still full: drop the oldest entry
        del _pat_cache[next(iter(_pat_cache))]
    _pat_cache[token_hash] = (user, now + _pat_cache_ttl)


async def _resolve_pat(token: str) -> HankoUser:
    if not _pat_resolver or not _app_name:
        raise TokenInvalidError("Not authenticated")

    token_hash = hashlib.sha256(token.encode()).hexdigest()
    if _pat_cache_ttl > 0:
        user = _cached_pat_user(token_hash)
        if user:
            return user

    try:
        user = await _pat_resolver(token_hash, _app_name)
    except httpx.HTTPError as e:
        # Login unreachable: the token can't be checked, so it's not valid
        logger.error(f"API token resolution failed: {type(e).__name__}: {e}")
        raise TokenInvalidError("Not authenticated") from e
    if not user:
        raise TokenInvalidError("Not authenticated")

    if _pat_cache_ttl > 0:
        _cache_pat_user(token_hash, user)
    return user


async def _authenticate(
    token: str, validator: Optional[JWTValidator] = None
) -> HankoUser:
    if _looks_like_jwt(token):
        return await (validator or get_jwt_validator()).validate_token(token)
    return await _resolve_pat(token)


async def authenticate_token(token: str) -> HankoUser:
    """Validate a Hanko JWT or a login API token (PAT) and return the user.

    For use outside FastAPI dependencies (middlewares, websockets...).

    Raises:
        TokenExpiredError: The JWT has expired.
        TokenInvalidError: Invalid JWT, or unknown API token (also when login
            can't be reached to resolve it).
        AuthenticationError: Other JWT validation errors.
    """
    return await _authenticate(token)


def _unauthorized(detail: str) -> HTTPException:
    return HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail=detail,
        headers={"WWW-Authenticate": "Bearer"},
    )


async def get_current_user(
    request: Request,
    validator: Annotated[JWTValidator, Depends(get_jwt_validator)],
    credentials: Annotated[
        Optional[HTTPAuthorizationCredentials], Depends(bearer_scheme)
    ],
) -> HankoUser:
    """Validate JWT or opaque PAT and return the authenticated user."""
    token = await get_token_from_request(request, credentials)
    if not token:
        raise _unauthorized("Not authenticated")

    try:
        return await _authenticate(token, validator)
    except TokenExpiredError as e:
        raise _unauthorized("Token has expired") from e
    except AuthenticationError as e:
        raise _unauthorized(str(e)) from e


async def get_current_user_optional(
    request: Request,
    validator: Annotated[JWTValidator, Depends(get_jwt_validator)],
    credentials: Annotated[
        Optional[HTTPAuthorizationCredentials], Depends(bearer_scheme)
    ],
) -> Optional[HankoUser]:
    """Return the current user, or ``None`` when unauthenticated."""
    token = await get_token_from_request(request, credentials)
    if not token:
        return None

    try:
        return await _authenticate(token, validator)
    except AuthenticationError:
        return None


async def get_osm_connection(
    request: Request,
    crypto: Annotated[CookieCrypto, Depends(get_cookie_crypto)],
) -> Optional[OSMConnection]:
    """Read and decrypt the OSM connection cookie."""
    encrypted = request.cookies.get("osm_connection")

    logger.debug(f"Looking for OSM connection cookie: found={encrypted is not None}")

    if not encrypted:
        logger.debug("No OSM cookie found, returning None")
        return None

    try:
        logger.debug("Attempting to decrypt OSM cookie...")
        osm = crypto.decrypt_osm_connection(encrypted)
        logger.debug(f"OSM connection decrypted successfully: {osm.osm_username}")
        return osm
    except CookieDecryptionError as e:
        logger.debug(f"OSM cookie decryption failed: {e}")
        return None


async def require_osm_connection(
    osm: Annotated[Optional[OSMConnection], Depends(get_osm_connection)],
) -> OSMConnection:
    """Return OSM connection or raise 403."""
    if not osm:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="OSM connection required",
        )
    return osm


def set_osm_cookie(
    response: Response,
    osm_connection: OSMConnection,
    config: AuthConfig,
    crypto: CookieCrypto,
) -> None:
    """Set encrypted OSM connection cookie on response."""
    encrypted = crypto.encrypt_osm_connection(osm_connection)

    # Calculate max_age from expires_at
    max_age = None
    if osm_connection.expires_at:
        delta = osm_connection.expires_at - datetime.utcnow()
        max_age = int(delta.total_seconds())

    logger.debug("Setting OSM cookie")

    response.set_cookie(
        key="osm_connection",
        value=encrypted,
        httponly=True,
        secure=config.cookie_secure,
        samesite=config.cookie_samesite,
        domain=config.cookie_domain,
        max_age=max_age,
        path="/",
    )


def clear_osm_cookie(
    response: Response,
    config: AuthConfig,
) -> None:
    """Clear OSM cookie using multiple attribute combinations."""
    for secure in [True, False]:
        for samesite in ["lax", "strict", "none"]:
            # SameSite=None requires Secure
            if samesite == "none" and not secure:
                continue
            # With domain
            if config.cookie_domain:
                response.set_cookie(
                    key="osm_connection",
                    value="",
                    httponly=True,
                    secure=secure,
                    samesite=samesite,
                    domain=config.cookie_domain,
                    max_age=0,
                    path="/",
                )

            # Without domain
            response.set_cookie(
                key="osm_connection",
                value="",
                httponly=True,
                secure=secure,
                samesite=samesite,
                max_age=0,
                path="/",
            )


# Type aliases for cleaner dependency injection
CurrentUser = Annotated[HankoUser, Depends(get_current_user)]
CurrentUserOptional = Annotated[Optional[HankoUser], Depends(get_current_user_optional)]
OSMConnectionDep = Annotated[Optional[OSMConnection], Depends(get_osm_connection)]
OSMConnectionRequired = Annotated[OSMConnection, Depends(require_osm_connection)]


# ===================================================================
# User Mapping Helpers
# ===================================================================


async def _resolve_new_user_id(
    hanko_user: HankoUser,
    db_conn,
    email_lookup_fn,
    user_creator_fn,
    user_id_generator,
) -> str:
    """Resolve app user ID via email lookup, user creation, or fallback."""
    new_user_id = None

    if email_lookup_fn:
        logger.debug(f"Searching for existing user with email: {hanko_user.email}")
        existing_user_id = await email_lookup_fn(db_conn, hanko_user.email)
        if existing_user_id:
            logger.info(
                "Found existing user by email: %s -> %s",
                hanko_user.email,
                existing_user_id,
            )
            new_user_id = existing_user_id

    if not new_user_id and user_creator_fn:
        logger.debug(f"Creating new user for Hanko user: {hanko_user.id}")
        new_user_id = await user_creator_fn(db_conn, hanko_user)
        logger.info(f"Created new user: {new_user_id}")

    if new_user_id:
        return new_user_id
    return user_id_generator() if user_id_generator else hanko_user.id


async def get_mapped_user_id(
    hanko_user: HankoUser,
    db_conn,  # psycopg AsyncConnection or databases Database/Connection
    app_name: str = "default",
    auto_create: bool = True,
    email_lookup_fn=None,  # Optional: async (conn, email) -> Optional[user_id]
    user_creator_fn=None,  # Optional: async (conn, hanko_user) -> user_id
    user_id_generator=None,  # Optional: func() -> str to generate new IDs
) -> str:
    """Get or create an app-specific user ID for a Hanko user."""
    app_user_id = await get_app_user_id(db_conn, hanko_user.id, app_name)
    if app_user_id is not None:
        logger.debug(f"Found mapping: {hanko_user.id} -> {app_user_id}")
        log_auth_event(
            "MAPPING_FOUND",
            app_name,
            hanko_user.id,
            email=hanko_user.email,
            app_user_id=app_user_id,
        )
        return app_user_id

    if not auto_create:
        logger.warning(f"No mapping found for Hanko user {hanko_user.id}")
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail=f"User not authorized for {app_name}",
        )

    new_user_id = await _resolve_new_user_id(
        hanko_user,
        db_conn,
        email_lookup_fn,
        user_creator_fn,
        user_id_generator,
    )
    await insert_mapping(db_conn, hanko_user.id, new_user_id, app_name)

    logger.info(f"Created mapping: {hanko_user.id} -> {new_user_id} ({app_name})")
    log_auth_event(
        "MAPPING_CREATED",
        app_name,
        hanko_user.id,
        email=hanko_user.email,
        app_user_id=new_user_id,
    )
    return new_user_id
