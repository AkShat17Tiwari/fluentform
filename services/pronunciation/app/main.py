from fastapi import FastAPI, WebSocket, WebSocketDisconnect, Depends
from fastapi.middleware.cors import CORSMiddleware
from app.websockets.connection_manager import manager
from app.core.config import settings

app = FastAPI(title="FluentForm Pronunciation AI", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "pronunciation"}

@app.websocket("/ws/audio")
async def websocket_endpoint(websocket: WebSocket, token: str = None):
    # In production, validate JWT token here
    if not token:
        await websocket.close(code=1008)
        return

    await manager.connect(websocket, user_id=token)
    try:
        while True:
            data = await websocket.receive_bytes()
            # Process chunk via AI engine
            # Broadcast partial response
            await manager.process_audio_chunk(token, data)
    except WebSocketDisconnect:
        manager.disconnect(token)
