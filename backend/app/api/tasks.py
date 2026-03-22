from fastapi import APIRouter, HTTPException, Depends, BackgroundTasks
from ..models.schemas import TaskCreate, TaskResponse, TaskListResponse, DetectionResult, TaskStatus
from ..models.database import create_task, get_task_by_id, get_tasks_by_user, update_task_result
from ..core.security import get_current_user_id
from ..core.config import settings
import httpx
import json
from datetime import datetime

router = APIRouter(prefix="/api/tasks", tags=["tasks"])


async def call_ai_service(task_id: str, file_path: str, file_type: str):
    """Background task to call AI service"""
    try:
        await update_task_result(task_id, {"status": "processing"}, TaskStatus.PROCESSING.value)

        # Determine detection type based on file type
        detection_type = "face" if file_type == "image" else "video"

        async with httpx.AsyncClient() as client:
            response = await client.post(
                f"{settings.AI_SERVICE_URL}/detect/{detection_type}",
                json={"file_path": file_path},
                timeout=60.0
            )
            result = response.json()

        await update_task_result(task_id, result, TaskStatus.COMPLETED.value)
    except Exception as e:
        await update_task_result(
            task_id,
            {"error": str(e), "is_fake": False, "confidence": 0.0},
            TaskStatus.FAILED.value
        )


@router.post("", response_model=TaskResponse)
async def create_new_task(
    task: TaskCreate,
    background_tasks: BackgroundTasks,
    user_id: str = Depends(get_current_user_id)
):
    new_task = await create_task(user_id, task.file_path, task.file_type)

    # Trigger AI detection in background
    background_tasks.add_task(
        call_ai_service,
        new_task["id"],
        task.file_path,
        task.file_type
    )

    return {
        "id": new_task["id"],
        "user_id": new_task["user_id"],
        "file_path": new_task["file_path"],
        "file_type": new_task["file_type"],
        "status": TaskStatus.PENDING,
        "result": None,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    }


@router.get("", response_model=TaskListResponse)
async def list_tasks(
    page: int = 1,
    page_size: int = 10,
    user_id: str = Depends(get_current_user_id)
):
    tasks, total = await get_tasks_by_user(user_id, page, page_size)

    formatted_tasks = []
    for t in tasks:
        result = None
        if t.get("result"):
            try:
                result = json.loads(t["result"])
            except:
                pass

        formatted_tasks.append({
            "id": t["id"],
            "user_id": t["user_id"],
            "file_path": t["file_path"],
            "file_type": t["file_type"],
            "status": t["status"],
            "result": result,
            "created_at": t["created_at"],
            "updated_at": t["updated_at"]
        })

    return {
        "tasks": formatted_tasks,
        "total": total,
        "page": page,
        "page_size": page_size
    }


@router.get("/{task_id}", response_model=TaskResponse)
async def get_task(
    task_id: str,
    user_id: str = Depends(get_current_user_id)
):
    task = await get_task_by_id(task_id, user_id)
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    result = None
    if task.get("result"):
        try:
            result = json.loads(task["result"])
        except:
            pass

    return {
        "id": task["id"],
        "user_id": task["user_id"],
        "file_path": task["file_path"],
        "file_type": task["file_type"],
        "status": task["status"],
        "result": result,
        "created_at": task["created_at"],
        "updated_at": task["updated_at"]
    }
