from fastapi import APIRouter, HTTPException, UploadFile, File, Depends
from fastapi.responses import FileResponse
from ..core.security import get_current_user_id
from ..core.config import settings
import os
import uuid
import aiofiles

router = APIRouter(prefix="/api", tags=["upload"])

ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp", ".mp4", ".webm"}
MAX_SIZE = 100 * 1024 * 1024  # 100MB


@router.post("/upload")
async def upload_file(
    file: UploadFile = File(...),
    user_id: str = Depends(get_current_user_id)
):
    # Check file extension
    ext = os.path.splitext(file.filename)[1].lower()
    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail=f"File type not allowed. Allowed: {', '.join(ALLOWED_EXTENSIONS)}"
    )

    # Read file size
    contents = await file.read()
    file_size = len(contents)

    if file_size > MAX_SIZE:
        raise HTTPException(status_code=400, detail="File too large (max 100MB)")

    # Generate unique filename
    unique_name = f"{uuid.uuid4()}{ext}"
    file_path = os.path.join(settings.UPLOAD_DIR, unique_name)

    # Ensure upload directory exists
    os.makedirs(settings.UPLOAD_DIR, exist_ok=True)

    # Save file
    async with aiofiles.open(file_path, "wb") as f:
        await f.write(contents)

    return {
        "filename": unique_name,
        "original_name": file.filename,
        "file_path": file_path,
        "file_type": "video" if ext in {".mp4", ".webm"} else "image",
        "size": file_size
    }


@router.get("/files/{filename}")
async def get_file(filename: str):
    file_path = os.path.join(settings.UPLOAD_DIR, filename)
    if not os.path.exists(file_path):
        raise HTTPException(status_code=404, detail="File not found")
    return FileResponse(file_path)
