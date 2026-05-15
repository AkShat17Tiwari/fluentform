type LogLevel = 'debug' | 'info' | 'warn' | 'error' | 'fatal';

interface LogEntry {
  level: LogLevel;
  message: string;
  service: string;
  timestamp: string;
  correlationId?: string;
  meta?: Record<string, unknown>;
}

const LOG_LEVELS: Record<LogLevel, number> = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
  fatal: 4,
};

export class Logger {
  private minLevel: LogLevel;

  constructor(
    private readonly service: string,
    level?: LogLevel
  ) {
    this.minLevel = level ?? ((process.env.LOG_LEVEL as LogLevel) || 'info');
  }

  debug(message: string, meta?: Record<string, unknown>) {
    this.log('debug', message, meta);
  }
  info(message: string, meta?: Record<string, unknown>) {
    this.log('info', message, meta);
  }
  warn(message: string, meta?: Record<string, unknown>) {
    this.log('warn', message, meta);
  }
  error(message: string, meta?: Record<string, unknown>) {
    this.log('error', message, meta);
  }
  fatal(message: string, meta?: Record<string, unknown>) {
    this.log('fatal', message, meta);
  }

  child(overrides: { service?: string; correlationId?: string }): Logger {
    const child = new Logger(overrides.service ?? this.service, this.minLevel);
    return child;
  }

  private log(level: LogLevel, message: string, meta?: Record<string, unknown>) {
    if (LOG_LEVELS[level] < LOG_LEVELS[this.minLevel]) return;

    const entry: LogEntry = {
      level,
      message,
      service: this.service,
      timestamp: new Date().toISOString(),
      meta,
    };

    const output = JSON.stringify(entry);

    switch (level) {
      case 'error':
      case 'fatal':
        console.error(output);
        break;
      case 'warn':
        console.warn(output);
        break;
      default:
        console.log(output);
    }
  }
}

export function createLogger(service: string, level?: LogLevel): Logger {
  return new Logger(service, level);
}
