import json
import httpx

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from openai import OpenAI

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Aponta para o Ollama local usando a interface compatível com OpenAI
ollama = OpenAI(
    base_url="http://localhost:11434/v1",
    api_key="ollama"
)


class Message(BaseModel):
    role: str
    content: str


class ChatRequest(BaseModel):
    messages: list[Message]
    model: str = "llama3.2"


@app.get("/models")
def list_models():
    """Retorna os modelos que o usuário tem instalados no Ollama."""
    try:
        res = httpx.get("http://localhost:11434/api/tags")
        models = [m["name"] for m in res.json().get("models", [])]
        return {"models": models or ["llama3.2"]}
    except Exception:
        return {"models": ["llama3.2"]}


@app.post("/chat")
def chat(req: ChatRequest):
    """Envia mensagens ao modelo e devolve a resposta via streaming (SSE)."""
    def stream_response():
        try:
            response = ollama.chat.completions.create(
                model=req.model,
                messages=[{"role": m.role, "content": m.content} for m in req.messages],
                stream=True,
            )

            for chunk in response:
                token = chunk.choices[0].delta.content
                if token:
                    yield f"data: {json.dumps({'content': token, 'done': False})}\n\n"

            yield f"data: {json.dumps({'content': '', 'done': True})}\n\n"

        except Exception as e:
            yield f"data: {json.dumps({'error': str(e), 'done': True})}\n\n"

    return StreamingResponse(stream_response(), media_type="text/event-stream")


@app.get("/health")
def health():
    return {"status": "ok"}
