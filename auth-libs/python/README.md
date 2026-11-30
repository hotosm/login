# HOTOSM Auth Library - Python

FastAPI, Litestar, and Django integration for Hanko SSO authentication with OSM
OAuth support.

## Installation

```bash
# Core only
pip install hotosm-auth

# With FastAPI support
pip install hotosm-auth[fastapi]

# With Django support
pip install hotosm-auth[django]

# With Litestar support
pip install hotosm-auth[litestar]
```

## Usage

### FastAPI

```python
from fastapi import FastAPI
from hotosm_auth_fastapi import setup_auth, Auth

app = FastAPI()
setup_auth(app)

@app.get("/me")
async def get_me(auth: Auth):
    return {"id": auth.user.id, "email": auth.user.email}
```

#### Auth outside dependencies

For middlewares or websockets, the same checks work with any Starlette
`Request`/`HTTPConnection`:

```python
from hotosm_auth import AuthenticationError
from hotosm_auth_fastapi import authenticate_token, get_cookie_token, init_auth

init_auth(
    config,
    app_name="tasking-manager",
    pat_resolver=resolver,
    cookie_origins=["https://tasks.hotosm.org"],  # CSRF check for the cookie
    pat_cache_ttl=60,  # cache resolved API tokens (default 0, no cache)
)

token = get_cookie_token(conn)  # None if the origin check fails
try:
    user = await authenticate_token(token)  # JWT or login API token
except AuthenticationError:
    ...
```

`cookie_origins` also applies to `CurrentUser`/`CurrentUserOptional`. With it
set, the `hanko` cookie only counts if the request `Origin` is in the list, or
if there is no `Origin` and the method is GET/HEAD.

#### User mappings

These take a psycopg `AsyncConnection` or a `databases` `Database`/`Connection`:

```python
from hotosm_auth_fastapi import (
    create_user_mapping,
    delete_user_mapping,
    get_app_user_id,
    get_hanko_user_id,
)

app_user_id = await get_app_user_id(db, hanko_user.id, "tasking-manager")
hanko_id = await get_hanko_user_id(db, "123", "tasking-manager")
await create_user_mapping(hanko_user.id, "123", db, "tasking-manager", email=email)
await delete_user_mapping(db, hanko_user.id, "tasking-manager", app_user_id="123")
```

`create_admin_mappings_router_psycopg(get_db, ...)` (admin panel API) also
works with both.

### Django

```python
# settings.py
INSTALLED_APPS = [..., 'hotosm_auth_django']
MIDDLEWARE = [..., 'hotosm_auth_django.HankoAuthMiddleware']

# views.py
from hotosm_auth_django import login_required

@login_required
def my_view(request):
    return JsonResponse({"user_id": request.hotosm.user.id})
```

### Litestar

```python
from litestar import Litestar, get
from hotosm_auth_litestar import setup_auth, Auth


@get("/me")
async def me(auth: Auth):
    return {"id": auth.user.id, "email": auth.user.email}


deps, route_handlers = setup_auth()
app = Litestar(route_handlers=[me, *route_handlers], dependencies=deps)
```

## Configuration

Set these environment variables:

```bash
HANKO_API_URL=https://login.hotosm.org
COOKIE_SECRET=your-32-byte-secret
COOKIE_DOMAIN=.hotosm.org

# Optional: OSM OAuth
OSM_CLIENT_ID=your_osm_client_id
OSM_CLIENT_SECRET=your_osm_secret
```

## Development

### Running Tests

```bash
# Install dev dependencies
uv sync --extra dev

# Run core tests (no framework dependencies)
uv run pytest

# Run with FastAPI tests
uv run --extra fastapi pytest

# Run with Django tests
uv run --extra django pytest

# Run with Litestar tests
uv run --extra litestar pytest

# Run all tests (FastAPI + Litestar + Django)
uv run --extra fastapi --extra litestar --extra django pytest

# Run with coverage
uv run --extra fastapi --extra litestar --extra django pytest --cov=src \
  --cov-report=term-missing
```

### Test Structure

**Core tests** (no framework dependencies):

- `tests/test_config.py` - Configuration loading and validation
- `tests/test_crypto.py` - Cookie encryption/decryption
- `tests/test_exceptions.py` - Exception hierarchy
- `tests/test_models.py` - HankoUser and OSMConnection models
- `tests/test_jwt_validator.py` - JWT payload parsing
- `tests/test_jwt_validation.py` - Full JWT validation with mocked JWKS
- `tests/test_osm_cookie.py` - OSM connection cookie round-trip
- `tests/test_osm_oauth.py` - OSM OAuth client with mocked HTTP

**FastAPI tests** (require `[fastapi]` extra):

- `tests/test_fastapi_setup.py` - Auth dependency setup
- `tests/test_fastapi_dependencies.py` - Dependency injection with mocked requests
- `tests/test_fastapi_osm_routes.py` - OSM OAuth routes (login, callback,
  status, disconnect)
- `tests/test_admin_routes.py` - Admin CRUD routes with mocked database
- `tests/test_fastapi_auth_helpers.py` - Cookie origin check, token
  authentication and API token cache
- `tests/test_fastapi_mappings.py` - Mapping helpers and raw SQL admin routes
  (psycopg and `databases` styles)

**Litestar tests** (require `[litestar]` extra):

- `tests/test_litestar_setup.py` - Auth context and setup API
- `tests/test_litestar_dependencies.py` - Dependency helpers with mocked requests
- `tests/test_litestar_osm_routes.py` - OSM OAuth routes (login, callback,
  status, disconnect)
- `tests/test_litestar_admin_routes.py` - Admin CRUD routes with mocked database

**Django tests** (require `[django]` extra):

- `tests/test_django_middleware.py` - Middleware and decorators
- `tests/test_django_osm_views.py` - OSM OAuth views
- `tests/test_django_admin_routes.py` - Admin CRUD routes with mocked database

### Test Coverage

Run with coverage report:

```bash
uv run --extra fastapi --extra litestar --extra django pytest --cov=src --cov-report=term-missing
```

Current coverage: **72%** (127 tests)

## Features

- JWT validation for Hanko tokens (RS256 with JWKS)
- OSM OAuth 2.0 integration
- Encrypted httpOnly cookies for OSM connection
- User mapping between Hanko and application users
- FastAPI, Litestar, and Django integrations

## License

AGPL-3.0
