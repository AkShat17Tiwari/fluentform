from pydantic_settings import BaseSettings
from typing import List

class Settings(BaseSettings):
    PORT: int = 4002
    REDIS_URL: str = "redis://localhost:6379"
    CORS_ORIGINS: List[str] = ["*"]
    MODEL_PATH: str = "/models/whisper_onnx"
    DEVICE: str = "cpu"
    ENABLE_QUANTIZATION: bool = True

    class Config:
        env_file = ".env"

settings = Settings()
