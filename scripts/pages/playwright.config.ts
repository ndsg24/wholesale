import { defineConfig } from '@playwright/test';

import { projectPath } from './path.ts';

const origin = 'http://127.0.0.1:' + (process.env.PREVIEW_PORT || '4173');

export default defineConfig({
  testDir: '.',
  testMatch: ['proposals.spec.ts'],
  workers: 2,
  fullyParallel: true,
  use: {
    baseURL: origin,
    reducedMotion: 'reduce',
    launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH },
  },
  webServer: {
    command: 'npm run preview:pages',
    cwd: '../..',
    url: origin + projectPath + '/',
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    { name: 'exported resources', testMatch: 'resources.spec.ts' },
    {
      name: 'mobile',
      use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
    },
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } },
    { name: 'ultrawide', use: { viewport: { width: 3440, height: 1440 } } },
  ],
});
