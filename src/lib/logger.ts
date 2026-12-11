/**
 * Lightweight structured JSON logger for Vercel serverless compatibility.
 * Zero dependencies, no worker transports, safe for edge/serverless.
 */

type LogLevel = 'info' | 'warn' | 'error' | 'debug';

interface LogContext {
  [key: string]: unknown;
}

function isProduction(): boolean {
  return process.env.NODE_ENV === 'production';
}

function sanitizeContext(ctx: LogContext): LogContext {
  if (!ctx || typeof ctx !== 'object') return {};

  const sensitiveKeys = [
    'password',
    'token',
    'secret',
    'key',
    'authorization',
    'cookie',
    'session',
    'credit_card',
    'card_number',
    'cvv',
    'api_key',
    'access_token',
    'refresh_token',
    'service_role',
    'anon_key',
  ];

  const sanitized: LogContext = {};
  for (const [key, value] of Object.entries(ctx)) {
    const lowerKey = key.toLowerCase();
    if (sensitiveKeys.some((k) => lowerKey.includes(k))) {
      sanitized[key] = '[REDACTED]';
    } else if (value instanceof Error) {
      sanitized[key] = {
        name: value.name,
        message: value.message,
        // Stack only in development
        ...(!isProduction() && { stack: value.stack }),
      };
    } else if (typeof value === 'object' && value !== null) {
      sanitized[key] = sanitizeContext(value as LogContext);
    } else {
      sanitized[key] = value;
    }
  }
  return sanitized;
}

function formatMessage(level: LogLevel, message: string, context: LogContext = {}): string {
  const timestamp = new Date().toISOString();
  const sanitized = sanitizeContext(context);

  const logEntry = {
    timestamp,
    level: level.toUpperCase(),
    message,
    ...(Object.keys(sanitized).length > 0 && { context: sanitized }),
    // Add request ID if available (can be populated by middleware)
    ...(process.env.REQUEST_ID && { requestId: process.env.REQUEST_ID }),
  };

  return JSON.stringify(logEntry);
}

export const logger = {
  info(message: string, context?: LogContext) {
    if (isProduction()) {
      console.log(formatMessage('info', message, context));
    } else {
      console.log(`[INFO] ${message}`, context ?? '');
    }
  },

  warn(message: string, context?: LogContext) {
    if (isProduction()) {
      console.warn(formatMessage('warn', message, context));
    } else {
      console.warn(`[WARN] ${message}`, context ?? '');
    }
  },

  error(message: string, context?: LogContext) {
    if (isProduction()) {
      console.error(formatMessage('error', message, context));
    } else {
      console.error(`[ERROR] ${message}`, context ?? '');
    }
  },

  debug(message: string, context?: LogContext) {
    if (!isProduction()) {
      console.debug(`[DEBUG] ${message}`, context ?? '');
    }
  },

  // Convenience method for API errors with structured metadata
  apiError(message: string, error: unknown, extraContext?: LogContext) {
    const errorContext: LogContext = {
      error: error instanceof Error ? { name: error.name, message: error.message } : error,
      ...extraContext,
    };
    this.error(message, errorContext);
  },

  // Convenience for audit/security events
  audit(event: string, context?: LogContext) {
    this.info(`AUDIT: ${event}`, { audit: true, ...context });
  },
};

export default logger;