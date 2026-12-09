import * as Sentry from '@sentry/react';

let enabled = false;

/** Starts Sentry only in production builds that have a DSN configured (VITE_SENTRY_DSN). */
export function initSentry({ dsn, isProduction = import.meta.env.PROD } = {}) {
  if (!dsn || !isProduction) return;
  Sentry.init({
    dsn,
    integrations: [Sentry.browserTracingIntegration()],
    // Sample a tenth of the traces: this is a demo, not a load test.
    tracesSampleRate: 0.1,
  });
  enabled = true;
}

export function logError(error, errorInfo = null) {
  if (!enabled) return;
  Sentry.withScope((scope) => {
    if (errorInfo) scope.setExtras(errorInfo);
    Sentry.captureException(error);
  });
}

/** Reports the error and tells the user. Returns the message that was shown. */
export function onError(error) {
  let errorInfo = {};
  let message = String(error);

  if (error instanceof Error) {
    message = error.message || message;
  } else if (error?.message) {
    errorInfo = error;
    message = error.message;
    error = new Error(message);
  }

  logError(error, errorInfo);
  alert(message);
  return message;
}
