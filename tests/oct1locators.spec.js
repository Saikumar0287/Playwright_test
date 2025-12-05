/*const {test, expect} = require('@playwright/test')
test('oct1Locators', async ({page})=>{

  await  page.goto('https://www.demoblaze.com/index.html')
  const pageURL= await page.url();
  console.log('The URL of the Page is:', pageURL);
  expect(page).toHaveURL('https://www.demoblaze.com/index.html');

// In Order to Click on Sign In Button,
  await page.locator('#login2').click(); // Or Else, we can use alternate Below command as well
//  await page.click('#login2');

// In order to fill Both Email Id & Password fields:

  //  await page.locator('#loginusername').fill('admin');
 //   await page.locator('#loginpassword').fill('admin');

// Instead of fill, we can use type as well and even combination of both locatoor & fill in a singlr command
await page.locator('#loginusername').type('admin');
await page.locator('#loginpassword').type('admin');

await page.click("//button[contains(text(),'Log in')]");

const LogOut = await page.locator("//a[contains(text(),'Log out')]");
await expect(LogOut).toBeVisible();
await page.close()



}) */

const {test, expect} = require('@playwright/test')
test('Locating Elements', async ({page})=>{

  await page.goto('https://www.demoblaze.com/index.html')
  const pageURL = await page.url();
console.log('The URL of the Page is:', pageURL);
await expect(page).toHaveURL('https://www.demoblaze.com/index.html')

await page.locator('#login2').click();
await page.locator('#loginusername').fill('admin');
await page.fill('#loginpassword', 'admin');

const LogoutBtn = await page.locator("//button[contains(text(),'Log in')]")
await expect(LogoutBtn).toBeVisible();

await page.close();



})














