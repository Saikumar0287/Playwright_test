const {test, expect} = require('@playwright/test')
test('Input Box', async ({page})=>{

await page.goto('https://www.emedevents.com/')
await page.locator("//span[contains(text(),'Log In')]").click();
await page.locator("//a[contains(text(),'Sign Up')]").click();

/*const Org_Radio = await page.locator("//span[contains(text(),'Healthcare Professional/Speaker')]");
await Org_Radio.check();
 await expect(Org_Radio).toBeChecked();


await page.locator("//span[contains(text(),'Healthcare Professional/Speaker')]").check();
await expect(await page.locator("//span[contains(text(),'Healthcare Professional/Speaker')]")).toBeChecked();
await expect.soft(await page.locator("//span[contains(text(),'Healthcare Professional/Speaker')]").isChecked()).toBeFalsy();
await expect.soft(await page.locator("//span[contains(text(),'Healthcare Professional/Speaker')]").isChecked()).toBeTruthy();

*/
await page.getByPlaceholder('First Name *');

expect(await page.getByPlaceholder('First Name *')).toBeEditable();

expect(await page.getByPlaceholder('First Name *')).toBeEnabled();
expect(await page.getByPlaceholder('First Name *')).toBeVisible();
expect(await page.getByPlaceholder('First Name *')).toBeEmpty();




await page.waitForTimeout(5000);

await page.close();

})