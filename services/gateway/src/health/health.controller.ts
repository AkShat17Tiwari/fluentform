import { Controller, Get } from '@nestjs/common';
import { HealthCheckService, HttpHealthIndicator, HealthCheck } from '@nestjs/terminus';
import { config } from '../config/env';

@Controller('health')
export class HealthController {
  constructor(
    private health: HealthCheckService,
    private http: HttpHealthIndicator,
  ) {}

  @Get()
  @HealthCheck()
  check() {
    return this.health.check([
      () => this.http.pingCheck('gateway', 'https://1.1.1.1'), // basic internet out test
      // In production, we'd check dependent services too:
      // () => this.http.pingCheck('auth', `${config.authServiceUrl}/health`),
      // () => this.http.pingCheck('pronunciation', `${config.pronunciationServiceUrl}/health`),
      // () => this.http.pingCheck('speech', `${config.speechServiceUrl}/health`),
    ]);
  }
}
