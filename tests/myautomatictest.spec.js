import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.emedevents.com/');
  await page.getByRole('button', { name: 'Accept' }).click();
  await page.getByRole('button', { name: 'Log In' }).click();
  await page.getByRole('textbox', { name: 'Email Address *' }).click();
  await page.getByRole('textbox', { name: 'Email Address *' }).fill('emed_demo@yopmail.com');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('eMed@123');
  await page.getByRole('button', { name: 'Log In' }).click();
  await page.goto('https://www.emedevents.com/user/prime-dashboard');
});