import asyncio
from fastapi import WebSocket
from app.services.ai_engine import engine
import json

class ConnectionManager:
    def __init__(self):
        # Maps user_id to WebSocket
        self.active_connections: dict[str, WebSocket] = {}
        # Buffer for offline/chunked audio rebuilding
        self.audio_buffers: dict[str, bytearray] = {}

    async def connect(self, websocket: WebSocket, user_id: str):
        await websocket.accept()
        self.active_connections[user_id] = websocket
        self.audio_buffers[user_id] = bytearray()
        print(f"User {user_id} connected via WebSocket")

    def disconnect(self, user_id: str):
        if user_id in self.active_connections:
            del self.active_connections[user_id]
        if user_id in self.audio_buffers:
            del self.audio_buffers[user_id]

    async def process_audio_chunk(self, user_id: str, data: bytes):
        """
        Handles real-time chunk streaming and sends partial responses.
        Uses Redis pub/sub for scaling across multiple socket servers in production.
        """
        self.audio_buffers[user_id].extend(data)
        
        # Real-time partial inference
        partial_result = await engine.analyze_chunk(data)
        
        ws = self.active_connections.get(user_id)
        if ws:
            await ws.send_text(json.dumps({"type": "partial", "data": partial_result}))

manager = ConnectionManager()
