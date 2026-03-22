import random
from ..schemas import DetectionResponse


def detect_face(file_path: str) -> DetectionResponse:
    """Mock face deepfake detection"""
    confidence = random.uniform(0.1, 0.95)
    return DetectionResponse(
        is_fake=confidence > 0.5,
        confidence=round(confidence, 2),
        detection_type="face",
        details={
            "faces_detected": random.randint(1, 3),
            "manipulated_faces": random.randint(0, 2) if confidence > 0.5 else 0
        }
    )
