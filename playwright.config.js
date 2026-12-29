import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  use: { baseURL: 'http://localhost:4323' },
  webServer: {
    command: 'npm run build && npm run preview -- --port 4323 --strictPort',
    url: 'http://localhost:4323',
  },
});
