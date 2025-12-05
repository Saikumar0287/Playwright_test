const {test, expect} = require('@playwright/test')
test('BuiltIn Locators', async ({page})=>{
await page.goto('https://v2.emedevents.com/')
const pageURL = await page.url();
await console.log('The URL of the page is:', pageURL)

const Logo= await page.getByAltText('eMedEvents Corporation')
 await expect(Logo).toBeVisible();
 // await page.getByRole('button', {type : 'button'}).click();
 await page.locator("//span[contains (text(),'Log In')]").click()

const userName = await page.getByPlaceholder('Email Address *').fill('Leena.gupta345@yopmail.com');
const password = await page.getByPlaceholder('Password *').fill('eMed@12345');
const ViewIcon = await page.locator('#basic-addon1').click();

// await page.getByRole('button', {type : 'submit'}).click();

await page.click("//button[@type='submit']")

// await page.locator("//button[contains(text(),'Remind Me Later')]").click();

const takeTour = await page.locator("//span[contains(text(),'Take a tour')]").textContent();
await expect(page.getByText(takeTour)).toBeVisible();
await page.close();
})