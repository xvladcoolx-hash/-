from pydantic_settings import BaseSettings
from functools import lru_cache

class Settings(BaseSettings):
    DATABASE_URL: str
    REDIS_URL: str
    SECRET_KEY: str
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 1440
    
    DEFAULT_API_ID: int = 2040
    DEFAULT_API_HASH: str = "b18441a1ff607e10a989891a5462e627"
    
    ENCRYPTION_KEY: str
    
    MAX_ACCOUNTS_PER_USER: int = 10
    MAX_MESSAGES_PER_HOUR: int = 100
    
    class Config:
        env_file = ".env"

@lru_cache()
def get_settings():
    return Settings()
