from fastapi import FastAPI
from app.api.market import router as market_router

app = FastAPI(
    title="AstraTrade AI API",
    description="AI-powered financial market analysis platform",
    version="1.0.0"
)

app.include_router(
    market_router,
    prefix="/api/v1/market",
    tags=["Market Data"]
)


@app.get("/")
def root():
    return {
        "application": "AstraTrade AI",
        "message": "Backend is running successfully",
        "status": "online"
    }


@app.get("/api/v1/health")
def health_check():
    return {
        "status": "healthy",
        "service": "AstraTrade AI Backend"
    }