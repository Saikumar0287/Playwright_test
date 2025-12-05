const {test,expect} = require('@playwright/test')

test('Homepage Test', async ({page})=>{

await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');


const PageURL = await page.url();
await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
console.log('The URL od the Page is:',PageURL);

const PageTitle = await page.title();
await expect(page).toHaveTitle('OrangeHRM');
console.log('The Title of the page is;',PageTitle);

})
