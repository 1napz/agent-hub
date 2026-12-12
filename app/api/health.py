
from datetime import datetime, timezone

from fastapi import APIRouter

router = APIRouter(
    prefix="/health",
    tags=["Health"]
)

@router.get("/live")
async def liveness():
    return {
        "status": "alive",
        "timestamp": datetime.now(
            timezone.utc
        ).isoformat()
    }

@router.get("/ready")
async def readiness():
    # Extend with real database and dependency checks.
    return {
        "status": "ready",
        "checks": {
            "application": "ok"
        },
        "timestamp": datetime.now(
            timezone.utc
        ).isoformat()
    }

Register in your FastAPI application:
from app.api.health import router as health_router

app.include_router(health_router)