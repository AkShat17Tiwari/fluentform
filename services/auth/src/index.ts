import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { getEnvOrDefault } from '@fluentform/utils';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Enable CORS
  app.enableCors({
    origin: getEnvOrDefault('CORS_ORIGINS', 'http://localhost:3000').split(','),
    credentials: true,
  });

  // Prefix all routes with /api/v1 (except health, usually health is outside, but here we can just put everything under api/v1 or keep auth at root of this service since Gateway proxies to it)
  // Let's keep it clean: Gateway strips `/api/v1/auth` to `/auth`, so this service listens on `/auth` natively.
  // Actually, standard NestJS practice might add a global prefix if we hit it directly. For now, Gateway maps `/api/v1/auth` -> `/auth`
  
  const port = parseInt(getEnvOrDefault('AUTH_PORT', '4001'), 10);
  await app.listen(port);
  console.log(`[auth] NestJS service listening on port ${port}`);
}

bootstrap();
