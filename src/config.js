const REQUIRED = {
  region: 'VITE_AWS_REGION',
  userPoolId: 'VITE_USER_POOL_ID',
  userPoolClientId: 'VITE_USER_POOL_CLIENT_ID',
  identityPoolId: 'VITE_IDENTITY_POOL_ID',
  bucket: 'VITE_S3_BUCKET',
  apiUrl: 'VITE_API_URL',
  stripePublishableKey: 'VITE_STRIPE_PUBLISHABLE_KEY',
};

export const MAX_ATTACHMENT_SIZE = 5_000_000;

/**
 * Reads the build-time settings from `VITE_*` variables (see .env.example).
 * Throws one error naming every missing variable, so a bad deploy is obvious.
 */
export function loadConfig(env = import.meta.env) {
  const missing = Object.values(REQUIRED).filter((name) => !env[name]);
  if (missing.length > 0) {
    throw new Error(
      `Missing environment variables: ${missing.join(', ')}. See .env.example.`,
    );
  }
  if (!/^pk_/.test(env.VITE_STRIPE_PUBLISHABLE_KEY)) {
    throw new Error(
      'VITE_STRIPE_PUBLISHABLE_KEY must be a publishable key (pk_...), never a secret key.',
    );
  }
  return {
    region: env.VITE_AWS_REGION,
    userPoolId: env.VITE_USER_POOL_ID,
    userPoolClientId: env.VITE_USER_POOL_CLIENT_ID,
    identityPoolId: env.VITE_IDENTITY_POOL_ID,
    bucket: env.VITE_S3_BUCKET,
    apiUrl: env.VITE_API_URL.replace(/\/+$/, ''),
    stripePublishableKey: env.VITE_STRIPE_PUBLISHABLE_KEY,
    sentryDsn: env.VITE_SENTRY_DSN || '',
  };
}

let cached;

/** The configuration, loaded once. */
export function getConfig() {
  cached ??= loadConfig();
  return cached;
}
