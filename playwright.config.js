import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/e2e',
  use: {
    baseURL: 'http://127.0.0.1:8080',
    headless: true,
  },
  webServer: {
    command: 'python3 -m http.server 8080 --directory site',
    url: 'http://127.0.0.1:8080',
    reuseExistingServer: true,
  },
});
