import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://v2.emedevents.com/');
  await page.getByRole('button', { name: 'Accept' }).click();

  await page.getByRole('textbox', { name: 'Search for your state' }).fill('internal medicine');
  await page.getByRole('button', { name: 'View all (800)' }).click();
  await page.getByRole('link', { name: 'Child Sex Abuse Child Sex' }).click();
  await page.getByRole('button', { name: 'Register arrow-down' }).click();
  await page.getByRole('button', { name: 'CHECKOUT' }).click();

  await page.locator('#register_data-attendee-1-firstname').fill('saikumar');

  await page.locator('#register_data-attendee-1-lastname').fill('Playwright');

  await page.locator('#register_data-attendee-1-email').fill('saikumarplaywright3@yopmail.com');
  await page.getByRole('combobox', { name: '* Profession' }).click();
  await page.getByTitle('Physician', { exact: true }).locator('div').click();

  await page.getByRole('combobox', { name: '* Speciality' }).fill('internal medicine');




  await page.getByRole('textbox', { name: '* Contact Address' }).fill('jacksonville FL,USA');

  await page.getByRole('combobox', { name: '* Medical License State' }).fill('florida');
 
 
  await page.getByRole('textbox', { name: '* License Number' }).fill('FL789');
  await page.getByRole('textbox', { name: '* License Expiry Date' }).click();
  await page.getByRole('button').filter({ hasText: /^$/ }).nth(4).click();
  await page.getByRole('button').filter({ hasText: /^$/ }).nth(3).click();
  await page.getByText('31', { exact: true }).click();
  await page.getByRole('textbox', { name: '* Date of Birth (MM/DD/YYYY)' }).click();
  await page.getByRole('button', { name: '2025' }).click();
  await page.getByRole('tabpanel', { name: 'Registrant information' }).getByRole('button').nth(1).click();

  await page.getByText('Nov').click();
  await page.getByTitle('1995-11-01').click();

  await page.locator('#register_data-attendee-1-zipcode').fill('523212');
  
  await page.locator('#register_data-attendee-1-phone').fill('9948515679');

  await page.getByText('Same as primary registrant').click();
  await page.getByRole('button', { name: 'Proceed' }).click();

  await page.getByRole('textbox', { name: '* Card number' }).fill('6011000000000012');
 
  await page.getByRole('textbox', { name: '* Security code / CVV' }).fill('258');

  await page.getByRole('textbox', { name: '* Expiry date' }).fill('12/2025');
 
  await page.getByRole('textbox', { name: '* Name of card holder' }).fill('saikumar');

  await page.getByRole('button', { name: 'Submit' }).click();
  await page.goto('https://v2.emedevents.com/payment/success?con=293820');
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'Print Ticket' }).click();
  const page1 = await page1Promise;
  await page.getByRole('button', { name: 'Start Course Now' }).click();
  await page.getByRole('img', { name: 'User Image' }).click();
  await page.getByText('Log out').click();
});