/**
 * End-to-end tests against the production build (node server.mjs), not the
 * dev server, so headers, compression and on-demand routes are the real ones.
 *
 * Two servers:
 *  - :4321 default production config: LEAD_DRIVER unset, so the form must
 *    refuse to pretend success (503 "non attivo")
 *  - :4322 LEAD_DRIVER=file, run from a folder in the OS temp dir so the
 *    test lead never lands in the project folder
 *
 * Run: npm run test:e2e (builds first). Reports: playwright-report/.
 */
import { defineConfig, devices } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

/** Shared with tests/e2e/contact.spec.ts. */
export const LEAD_DIR = join(tmpdir(), 'orqestra-e2e-leads');
mkdirSync(LEAD_DIR, { recursive: true });

const env = { LEAD_RATE_LIMIT: '100', HOST: '127.0.0.1' };

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : 4,
  reporter: [['list'], ['html', { open: 'never' }], ['json', { outputFile: 'reports/e2e-results.json' }]],
  use: {
    baseURL: 'http://127.0.0.1:4321',
    trace: 'off',
    locale: 'it-IT',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: [
    {
      command: 'node server.mjs',
      url: 'http://127.0.0.1:4321/',
      env: { ...env, PORT: '4321' },
      reuseExistingServer: !process.env.CI,
      timeout: 60_000,
    },
    {
      command: `node "${resolve('server.mjs')}"`,
      cwd: LEAD_DIR,
      url: 'http://127.0.0.1:4322/',
      env: { ...env, PORT: '4322', LEAD_DRIVER: 'file' },
      reuseExistingServer: false,
      timeout: 60_000,
    },
  ],
});
