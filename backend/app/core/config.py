"""Application configuration loaded from environment variables."""

from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    """Application settings.

    Loads configuration from environment variables.
    BETTER_AUTH_SECRET must match the frontend configuration.
    """

    better_auth_secret: str
    database_url: str = ""

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"


settings = Settings()
