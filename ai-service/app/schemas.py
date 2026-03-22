from pydantic import BaseModel
from typing import Literal


class DetectionRequest(BaseModel):
    file_path: str


class DetectionResponse(BaseModel):
    is_fake: bool
    confidence: float
    detection_type: Literal["face", "image", "video"]
    details: dict = {}
