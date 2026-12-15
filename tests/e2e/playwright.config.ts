import { defineConfig } from '@playwright/test';

const SHOP_URL = process.env.SHOP_URL;
if (!SHOP_URL) {
  throw new Error('Set SHOP_URL to the shop under test');
}

export default defineConfig({
  testDir: './tests',
  timeout: 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: false,
  retries: 0,
  workers: 1,
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    baseURL: SHOP_URL,
    ignoreHTTPSErrors: true,
    screenshot: 'only-on-failure',
    locale: 'de-DE',
  },
});
