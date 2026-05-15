import * as Sentry from "@sentry/node";
import * as opentelemetry from "@opentelemetry/sdk-node";
import { getNodeAutoInstrumentations } from "@opentelemetry/auto-instrumentations-node";
import promClient from "prom-client";

export function initObservability(serviceName: string) {
  // 1. Initialize Prometheus Metrics
  const register = new promClient.Registry();
  promClient.collectDefaultMetrics({ register, prefix: `${serviceName}_` });

  // 2. Initialize Sentry (Crash reporting)
  Sentry.init({
    dsn: process.env.SENTRY_DSN || "",
    tracesSampleRate: 1.0,
    environment: process.env.NODE_ENV || "development",
  });

  // 3. Initialize OpenTelemetry (Distributed Tracing)
  const sdk = new opentelemetry.NodeSDK({
    traceExporter: new opentelemetry.tracing.ConsoleSpanExporter(), // Replace with OTLP in prod
    instrumentations: [getNodeAutoInstrumentations()],
  });
  
  sdk.start();

  return {
    metricsRegister: register,
    getMetrics: async () => await register.metrics(),
  };
}

export { Sentry };
