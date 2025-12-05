const {test,expect} = require('@playwright/test')

test('eMed Login Check',async ({page})=>{

await page.goto('https://v2.emedevents.com/') // Open URL
const PageURL= await page.url();
await expect(page).toHaveURL('https://v2.emedevents.com/')
console.log("The URL of the Page is:",PageURL)
const PageTitle=await page.title()
await expect(page).toHaveTitle("CME/CE Conferences 2022 | Find Online CME Courses & Onsite Medical Conferences")
console.log("The Title of the page is:",PageTitle)

await page.locator("//button[@type='button']//span[contains(text(),'Log In')]").click(); // Click on Login Buttton from HomePage
await page.locator("//input[@placeholder='Email Address *']").fill('emed_demo@yopmail.com') // Enter Email Address
await page.locator("//input[@placeholder='Password *']").fill('eMed@123') // Enter Password
await page.locator("//button[@type='submit']").click(); // Click on Login Button
await page.waitForTimeout(5000)
const MyDashboard=await page.locator("//span[contains(text(),'My Dashboard')]")
await expect(MyDashboard).toBeVisible();
await page.locator("//span[@class='ant-badge']//img[@alt='User Image']").click(); // Click on Profile Icon
await page.locator("//a[contains(text(),'Log out')]").click();

await page.close();

})