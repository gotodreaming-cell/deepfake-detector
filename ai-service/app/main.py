from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .schemas import DetectionRequest, DetectionResponse
from .detectors import face, image, video

app = FastAPI(title="AI Detection Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/detect/face", response_model=DetectionResponse)
async def detect_face(request: DetectionRequest):
    return face.detect_face(request.file_path)


@app.post("/detect/image", response_model=DetectionResponse)
async def detect_image(request: DetectionRequest):
    return image.detect_image(request.file_path)


@app.post("/detect/video", response_model=DetectionResponse)
async def detect_video(request: DetectionRequest):
    return video.detect_video(request.file_path)


@app.get("/health")
async def health():
    return {"status": "healthy", "service": "ai-detection"}
