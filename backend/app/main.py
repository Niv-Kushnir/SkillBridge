from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.health import router as health_router

app = FastAPI(title="SkillBridge API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["GET"],
)

app.include_router(health_router)
