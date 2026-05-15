import { getEnvOrDefault } from '@fluentform/utils';

export const config = {
  port: parseInt(getEnvOrDefault('GATEWAY_PORT', '3001'), 10),
  jwtSecret: getEnvOrDefault('JWT_SECRET', 'dev-secret-change-in-production'),
  corsOrigins: getEnvOrDefault('CORS_ORIGINS', 'http://localhost:3000').split(','),
  authServiceUrl: getEnvOrDefault('AUTH_SERVICE_URL', 'http://localhost:4001'),
  pronunciationServiceUrl: getEnvOrDefault('PRONUNCIATION_SERVICE_URL', 'http://localhost:4002'),
  speechServiceUrl: getEnvOrDefault('SPEECH_SERVICE_URL', 'http://localhost:4003'),
  analyticsServiceUrl: getEnvOrDefault('ANALYTICS_SERVICE_URL', 'http://localhost:4004'),
} as const;
