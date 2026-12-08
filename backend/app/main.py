from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.market import router as market_router

app = FastAPI(
    title="AstraTrade AI API",
    description="AI-powered financial market analysis platform",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_origin_regex=r"^http://192\.168\.\d+\.\d+:3000$",
    allow_methods=["GET"],
    allow_headers=["*"],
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