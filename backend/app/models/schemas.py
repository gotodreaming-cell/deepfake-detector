from pydantic import BaseModel, EmailStr
from typing import Optional, Literal
from datetime import datetime
from enum import Enum


class UserCreate(BaseModel):
    username: str
    email: EmailStr
    password: str


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    id: str
    username: str
    email: str
    created_at: datetime


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class TaskStatus(str, Enum):
    PENDING = "pending"
    PROCESSING = "processing"
    COMPLETED = "completed"
    FAILED = "failed"


class DetectionResult(BaseModel):
    is_fake: bool
    confidence: float
    detection_type: Literal["face", "image", "video"]
    details: dict = {}


class TaskCreate(BaseModel):
    file_path: str
    file_type: Literal["image", "video"]


class TaskResponse(BaseModel):
    id: str
    user_id: str
    file_path: str
    file_type: Literal["image", "video"]
    status: TaskStatus
    result: Optional[DetectionResult] = None
    created_at: datetime
    updated_at: datetime


class TaskListResponse(BaseModel):
    tasks: list[TaskResponse]
    total: int
    page: int
    page_size: int
