const {test, expect} = require('@playwright/test')
test('Locators Inspection', async ({page})=>{
await page.goto('https://demoblaze.com/')

await page.locator('#login2').click();
// await page.click('#login2')

await page.fill("input[id='loginusername']",'saikumar@yopmail.com');

await page.locator("//input[@id='loginpassword']").fill('sai@123');

await page.click("//button[contains (text(),'Log in')]");

await page.close();


})