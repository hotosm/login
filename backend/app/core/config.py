"""Runtime configuration for the backend service."""

from pydantic_settings import BaseSettings, SettingsConfigDict

# Used when CORS_ORIGINS is unset, so local and dev setups need no extra config.
DEFAULT_CORS_ORIGINS = [
    "http://localhost",
    "http://127.0.0.1",
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:3040",
    "http://127.0.0.1:3040",
    "http://localhost:5174",
    "http://127.0.0.1:5174",
    # Subdomain routing for development (HTTPS)
    "https://portal.hotosm.test",
    "https://login.hotosm.test",
    "https://dronetm.hotosm.test",
    "https://fair.hotosm.test",
    "https://openaerialmap.hotosm.test",
    "https://chatmap.hotosm.test",
    "https://umap.hotosm.test",
    "https://export-tool.hotosm.test",
    # Production domains
    "https://portal.hotosm.org",
    "https://dev.portal.hotosm.org",
    "https://dev.login.hotosm.org",
    "https://login.hotosm.org",
    "https://chatmap.hotosm.org",
    "https://chatmap-dev.hotosm.org",
    "https://dev.chatmap.hotosm.org",
    "https://fair.hotosm.org",
    "https://fair-dev.hotosm.org",
    "https://ai.hotosm.org",
    "https://stage.ai.hotosm.org",
    "https://dev.ai.hotosm.org",
    "https://umap.hotosm.org",
    "https://umap-dev.hotosm.org",
    "https://field.hotosm.org",
    "https://fieldtm.hotosm.org",
    "https://export.hotosm.org",
    "https://upload.imagery.hotosm.org",
    "https://upload.stage.imagery.hotosm.org",
    "https://imagery.hotosm.org",
    "https://stage.imagery.hotosm.org",
    "https://dev.umap.hotosm.org",
    # Test environments
    "https://dronetm.testlogin.hotosm.org",
    "https://fair.testlogin.hotosm.org",
    "https://umap.testlogin.hotosm.org",
    "https://export.testlogin.hotosm.org",
    "https://fieldtm.testlogin.hotosm.org",
    "https://drone.hotosm.org",
    "https://drone-dev.hotosm.org",
    "https://dev.drone.hotosm.org",
]


class Settings(BaseSettings):
    """Application settings."""

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
    )

    # Database
    database_url: str = "postgresql+asyncpg://hanko:hanko@hanko-db:5432/hanko"

    # Authentication
    hanko_api_url: str = "http://hanko:8000"
    cookie_secret: str
    cookie_domain: str | None = None

    # OSM OAuth
    osm_client_id: str | None = None
    osm_client_secret: str | None = None

    # Admin configuration
    admin_emails: str = ""  # comma-separated

    @property
    def admin_email_list(self) -> list[str]:
        """Parse admin_emails into a list of lowercase email addresses."""
        return [e.strip().lower() for e in self.admin_emails.split(",") if e.strip()]

    # CORS: origins allowed to call this API with credentials (comma-separated).
    # Setting it replaces DEFAULT_CORS_ORIGINS rather than adding to it.
    cors_origins: str = ""

    @property
    def cors_origin_list(self) -> list[str]:
        """Parse cors_origins, falling back to DEFAULT_CORS_ORIGINS when unset."""
        origins = [
            o.strip().rstrip("/") for o in self.cors_origins.split(",") if o.strip()
        ]
        return origins or DEFAULT_CORS_ORIGINS

    # App URLs for admin proxy
    portal_backend_url: str = "http://portal-backend:8000"
    dronetm_backend_url: str = "http://dronetm-backend:8000"
    fair_backend_url: str = "http://fair-backend:8000"
    oam_backend_url: str = "http://oam-backend:8080"
    umap_backend_url: str = "http://umap-app:8000"
    export_tool_backend_url: str = "http://export-tool-app:8000"
    chatmap_backend_url: str = "http://chatmap-api:8000"
    tasking_manager_backend_url: str = "http://tm-backend:5000"

    # Hanko database for admin lookups
    hanko_db_url: str = "postgresql://hanko:hanko@hanko-db:5432/hanko"

    # Shared secret for internal service-to-service calls (PAT resolution)
    login_internal_api_key: str = ""

    # SMTP configuration for outbound emails (data deletion requests, etc.)
    smtp_host: str = ""
    smtp_port: int = 587
    smtp_user: str = ""
    smtp_password: str = ""
    smtp_from_address: str = ""
    smtp_starttls: bool = True

    # Public base URLs of this login deployment (already provided as env vars in
    # docker-compose). backend_url serves /api/* (image endpoints); frontend_url
    # serves /app/* (the invitation accept page). Empty => relative URLs.
    backend_url: str = ""
    frontend_url: str = ""

    # LearnWorlds (learn.hotosm.org) Custom SSO. The client id is public — it
    # ships in the school's own HTML — but the secret is not. Unset means the
    # SSO endpoint answers 503 instead of failing at import time.
    learnworlds_school_url: str = ""
    learnworlds_client_id: str = ""
    learnworlds_client_secret: str = ""

    # LinkedIn app used only by the LearnWorlds linking screen, to find the
    # courses of people who joined the school with LinkedIn. Unset hides the
    # option.
    linkedin_client_id: str = ""
    linkedin_client_secret: str = ""

    # S3/MinIO storage for group avatar/banner images. When unset, images fall
    # back to the local filesystem (fine for dev without object storage).
    s3_endpoint_url: str | None = None
    s3_bucket_name: str | None = None
    s3_access_key: str | None = None
    s3_secret_key: str | None = None

    @property
    def app_urls(self) -> dict[str, str]:
        """Get app URLs as a dictionary."""
        return {
            "portal": self.portal_backend_url,
            "drone-tm": self.dronetm_backend_url,
            "fair": self.fair_backend_url,
            "oam": self.oam_backend_url,
            "umap": self.umap_backend_url,
            "osm-export-tool": self.export_tool_backend_url,
            "chatmap": self.chatmap_backend_url,
            "tasking-manager": self.tasking_manager_backend_url,
        }


settings = Settings()
