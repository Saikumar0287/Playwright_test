const {test , expect} = require('@playwright/test');
test('Oct1HomepageTest', async ({page})=>{
await page.goto('https://www.demoblaze.com/index.html');

const pageURL = await page.url();
console.log('The URL of the Page is:', pageURL);
await expect(page).toHaveURL('https://www.demoblaze.com/index.html');

const pageTitle = await page.title();
console.log('The Title of the Page is:', pageTitle);
await expect(page).toHaveTitle('STORE');
await page.close();
}
)