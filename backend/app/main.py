from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes.health import router as health_router
from app.api.routes.chat import router as chat_router

app = FastAPI(
    title="SecondBrainAI",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(
    health_router,
    prefix="/api/v1",
    tags=["Health"],
)

app.include_router(
    chat_router,
    prefix="/api/v1",
    tags=["Chat"],
)

@app.get("/")
async def root():
    return {
        "application": "SecondBrainAI",
        "version": "1.0.0",
        "status": "Running",
        "message": "Welcome to SecondBrainAI 🚀"
    }