import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: { outDir: 'dist', sourcemap: true },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.js'],
    // Dummy values: the tests never talk to AWS or Stripe.
    env: {
      VITE_AWS_REGION: 'us-east-1',
      VITE_USER_POOL_ID: 'us-east-1_testpool',
      VITE_USER_POOL_CLIENT_ID: 'testclientid',
      VITE_IDENTITY_POOL_ID: 'us-east-1:00000000-0000-0000-0000-000000000000',
      VITE_S3_BUCKET: 'test-bucket',
      VITE_API_URL: 'https://api.example.test/dev',
      VITE_STRIPE_PUBLISHABLE_KEY: 'pk_test_dummy',
    },
  },
});
