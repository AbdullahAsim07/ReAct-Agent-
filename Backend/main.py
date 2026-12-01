
import logging
from uuid import uuid4

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field, field_validator
from fastapi.middleware.cors import CORSMiddleware

from agent import graph


logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


app = FastAPI(
    title="ReAct AI Agent API",
    description="API for our LangGraph ReAct Agent",
    version="1.2.0"
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    message: str = Field(
        min_length=1,
        max_length=5000,
        description="Message for the AI Agent"
    )

    thread_id: str = Field(
        default="",
        max_length=100,
        description="Unique conversation ID"
    )

    @field_validator("message")
    @classmethod
    def validate_message(cls, value):
        value = value.strip()

        if not value:
            raise ValueError("Message cannot be empty.")

        return value

    @field_validator("thread_id")
    @classmethod
    def validate_thread_id(cls, value):
        return value.strip()


class ChatResponse(BaseModel):
    response: str
    thread_id: str


@app.get("/")
def home():
    return {
        "message": "ReAct AI Agent API is running!"
    }


@app.post("/chat", response_model=ChatResponse)
def chat(request: ChatRequest):

    current_thread_id = request.thread_id or str(uuid4())

    config = {
        "configurable": {
            "thread_id": current_thread_id
        }
    }

    try:
        result = graph.invoke(
            {
                "message": [
                    {
                        "role": "user",
                        "content": request.message
                    }
                ]
            },
            config=config
        )

        if not result.get("message"):
            raise HTTPException(
                status_code=500,
                detail="Agent returned an empty response."
            )

        agent_response = result["message"][-1].content

        return ChatResponse(
            response=agent_response,
            thread_id=current_thread_id
        )

    except HTTPException:
        raise

    except Exception:
        logger.exception("Agent execution failed")

        raise HTTPException(
            status_code=500,
            detail="Something went wrong while processing your message."
        )
