import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { TerminusModule } from '@nestjs/terminus';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD, APP_INTERCEPTOR, APP_FILTER } from '@nestjs/core';

import { ProxyController } from './proxy/proxy.controller';
import { ProxyService } from './proxy/proxy.service';
import { HealthController } from './health/health.controller';
import { GatewayWebSocket } from './websocket/gateway.websocket';
import { CircuitBreakerInterceptor } from './common/circuit-breaker.interceptor';
import { LoggingInterceptor } from './common/logging.interceptor';
import { GlobalErrorFilter } from './common/error.filter';

@Module({
  imports: [
    HttpModule,
    TerminusModule,
    // Rate Limiting: max 100 requests per 60 seconds
    ThrottlerModule.forRoot([{
      ttl: 60000,
      limit: 100,
    }]),
  ],
  controllers: [HealthController, ProxyController],
  providers: [
    ProxyService,
    GatewayWebSocket,
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: LoggingInterceptor,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: CircuitBreakerInterceptor,
    },
    {
      provide: APP_FILTER,
      useClass: GlobalErrorFilter,
    }
  ],
})
export class AppModule {}
