from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.gemini_service import generate_response
import traceback

router = APIRouter(prefix="/chat", tags=["Chat"])


class ChatRequest(BaseModel):
    message: str


@router.post("")
async def chat(request: ChatRequest):
    try:
        response = generate_response(request.message)

        return {
            "success": True,
            "user_message": request.message,
            "ai_response": response
        }

    except Exception as e:
        traceback.print_exc()   # Prints the real error in the terminal
        raise HTTPException(status_code=500, detail=str(e))