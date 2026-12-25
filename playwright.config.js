import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30 * 1000,
  retries: 0,
  reporter: 'html',
  use: {
    baseURL: 'https://api.transcripts.example.com',
  },
});