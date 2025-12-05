import { test, expect, devices } from '@playwright/test';

test.use({
  ...devices['iPhone 14'],
});

test('test', async ({ page }) => {
  await page.goto('about:blank');
});