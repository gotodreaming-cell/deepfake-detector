import random
from ..schemas import DetectionResponse


def detect_image(file_path: str) -> DetectionResponse:
    """Mock image manipulation detection"""
    confidence = random.uniform(0.1, 0.9)
    return DetectionResponse(
        is_fake=confidence > 0.5,
        confidence=round(confidence, 2),
        detection_type="image",
        details={
            " tampering_type": random.choice(["copy-move", "splicing", "removal", "none"]),
            "tampering_regions": random.randint(0, 5) if confidence > 0.5 else 0
        }
    )
