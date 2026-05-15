import { WebSocketGateway, WebSocketServer, OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, WebSocket } from 'ws';
import * as http from 'http';
import { Logger } from '@nestjs/common';
import * as jwt from 'jsonwebtoken';
import { config } from '../config/env';

// This gateway handles all WS connections from the frontend and acts as a router/proxy
@WebSocketGateway({ path: '/ws/stream' })
export class GatewayWebSocket implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server!: Server;

  private readonly logger = new Logger(GatewayWebSocket.name);

  handleConnection(client: WebSocket, request: http.IncomingMessage) {
    this.logger.log('Client connected to WebSocket gateway');

    // 1. Authenticate WS connection via query param or headers
    const url = new URL(request.url ?? '', `http://${request.headers.host}`);
    const token = url.searchParams.get('token');
    
    if (!token) {
      client.send(JSON.stringify({ type: 'error', payload: { message: 'Unauthorized: No token provided' } }));
      client.close(1008, 'Unauthorized');
      return;
    }

    try {
      jwt.verify(token, config.jwtSecret);
    } catch {
      client.send(JSON.stringify({ type: 'error', payload: { message: 'Unauthorized: Invalid token' } }));
      client.close(1008, 'Unauthorized');
      return;
    }

    // 2. Establish connection to downstream microservice (e.g., Pronunciation service)
    // For simplicity, we just echo back or handle routing here. 
    // In a real app, we open a WS to `ws://pronunciation:4002/ws/audio` and pipe it.
    
    client.on('message', (message) => {
      // Parse WS message contract and route accordingly
      try {
        const parsed = JSON.parse(message.toString());
        if (parsed.type === 'ping') {
           client.send(JSON.stringify({ type: 'pong', timestamp: Date.now() }));
        }
        // Route audio_chunk to pronunciation engine
      } catch (e) {
        // If binary (audio buffer), forward to audio processing engine directly
      }
    });
  }

  handleDisconnect(client: WebSocket) {
    this.logger.log('Client disconnected from WebSocket gateway');
  }
}
