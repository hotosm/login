"""Shared permissions for HOT tools: roles, access rules and the sharing contract."""

__version__ = "0.1.0a1"

from hotosm_permissions.catalog import Permission, ToolCatalog
from hotosm_permissions.context import (
    GroupRole,
    GroupType,
    Membership,
    PermissionContext,
)
from hotosm_permissions.engine import GrantLike, SubjectType, can, effective_role
from hotosm_permissions.login_client import (
    LoginClient,
    LoginGroup,
    LoginUnavailable,
    LoginUser,
    PublicGroup,
    PublicGroupPage,
)
from hotosm_permissions.roles import (
    DEFAULT_ROLE_DISPLAY,
    LOCALES,
    ROLE_RANK,
    ROLES,
    GrantableRole,
    Role,
    RoleDisplay,
)
from hotosm_permissions.schemas import (
    AccessGrant,
    AccessOwner,
    GrantRoleUpdate,
    ItemAccess,
    LinkUpdate,
    OwnerTransfer,
    UserGrantCreate,
)
from hotosm_permissions.tool_roles import RoleOption, ToolRoles

__all__ = [
    # Version
    "__version__",
    # Roles
    "Role",
    "GrantableRole",
    "ROLES",
    "ROLE_RANK",
    "LOCALES",
    "RoleDisplay",
    "DEFAULT_ROLE_DISPLAY",
    # Catalog
    "Permission",
    "ToolCatalog",
    # Tool roles
    "ToolRoles",
    "RoleOption",
    # Context
    "GroupType",
    "GroupRole",
    "Membership",
    "PermissionContext",
    # Engine
    "SubjectType",
    "GrantLike",
    "effective_role",
    "can",
    # Login client
    "LoginClient",
    "LoginGroup",
    "LoginUser",
    "PublicGroup",
    "PublicGroupPage",
    "LoginUnavailable",
    # REST contract
    "AccessOwner",
    "AccessGrant",
    "ItemAccess",
    "GrantRoleUpdate",
    "UserGrantCreate",
    "LinkUpdate",
    "OwnerTransfer",
]
