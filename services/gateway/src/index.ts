import { NestFactory } from '@nestjs/core';
import { WsAdapter } from '@nestjs/platform-ws';
import helmet from 'helmet';
import { AppModule } from './app.module';
import { config } from './config/env';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: ['log', 'error', 'warn', 'debug', 'verbose'],
  });

  // Enable Security Headers
  app.use(helmet());

  // Enable CORS
  app.enableCors({
    origin: config.corsOrigins,
    credentials: true,
  });

  // Enable WebSocket Adapter (ws instead of socket.io)
  app.useWebSocketAdapter(new WsAdapter(app));

  await app.listen(config.port);
  console.log(`[gateway] API Gateway (NestJS) running on port ${config.port}`);
}
bootstrap();
