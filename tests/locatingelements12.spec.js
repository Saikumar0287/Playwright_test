const {test,expect} = require('@playwright/test')

test('Locating Elements',async ({page})=>{
await page.goto('https://www.demoblaze.com/')

//Click on Login Button 
await page.locator('#login2').click();
await page.waitForTimeout(3000);

// Fill Details like Login ID & Password:
await page.locator('#loginusername').fill('Andrew Campbell')  //Login ID
await page.locator("#loginpassword").fill('Andrew@123')


await page.locator("//button[@onclick='logIn()']").click();

await page.close();


})