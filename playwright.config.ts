import process from 'node:process';
import { defineConfig, devices } from '@playwright/test';

const baseURL = 'http://localhost:3000';

// Run it with `bun run test:e2e`: `scripts/e2e.ts` points the app at the local Supabase stack first.
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  // One retry in CI, so a failure leaves a trace. `scripts/e2e-flaky-budget.ts` keeps retries from hiding flakes.
  retries: process.env.CI ? 1 : 0,
  // `scripts/e2e-flaky-budget.ts` reads the JSON report.
  reporter: process.env.CI
    ? [['list'], ['html', { open: 'never' }], ['json', { outputFile: 'test-results/e2e-results.json' }]]
    : 'list',
  use: { baseURL, trace: 'on-first-retry' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'bun run build && bun run start --port 3000',
    url: `${baseURL}/api/health`,
    // An app already running on the port may point anywhere, a hosted project included.
    reuseExistingServer: false,
    timeout: 240_000,
  },
});
