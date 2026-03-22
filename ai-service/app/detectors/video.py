import random
from ..schemas import DetectionResponse


def detect_video(file_path: str) -> DetectionResponse:
    """Mock video deepfake detection"""
    confidence = random.uniform(0.1, 0.95)
    fake_frames = random.randint(10, 100) if confidence > 0.5 else 0
    return DetectionResponse(
        is_fake=confidence > 0.5,
        confidence=round(confidence, 2),
        detection_type="video",
        details={
            "total_frames": random.randint(100, 500),
            "analyzed_frames": min(fake_frames + 20, 500),
            "suspicious_frames": fake_frames,
            "audio_analyzed": True,
            "audio_fake": confidence > 0.7
        }
    )
