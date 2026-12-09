import { describe, expect, it } from 'vitest';
import { loadConfig } from './config.js';

const valid = {
  VITE_AWS_REGION: 'us-east-1',
  VITE_USER_POOL_ID: 'us-east-1_pool',
  VITE_USER_POOL_CLIENT_ID: 'client',
  VITE_IDENTITY_POOL_ID: 'us-east-1:id',
  VITE_S3_BUCKET: 'bucket',
  VITE_API_URL: 'https://api.example.test/dev/',
  VITE_STRIPE_PUBLISHABLE_KEY: 'pk_test_abc',
};

describe('loadConfig', () => {
  it('maps the VITE_* variables and trims the trailing slash of the API url', () => {
    expect(loadConfig(valid)).toMatchObject({
      region: 'us-east-1',
      bucket: 'bucket',
      apiUrl: 'https://api.example.test/dev',
      sentryDsn: '',
    });
  });

  it('names every missing variable in one error', () => {
    expect(() =>
      loadConfig({ ...valid, VITE_S3_BUCKET: '', VITE_API_URL: undefined }),
    ).toThrow(/VITE_API_URL, VITE_S3_BUCKET|VITE_S3_BUCKET, VITE_API_URL/);
  });

  it('refuses a Stripe secret key', () => {
    expect(() =>
      loadConfig({ ...valid, VITE_STRIPE_PUBLISHABLE_KEY: 'sk_live_abc' }),
    ).toThrow(/publishable/);
  });
});
