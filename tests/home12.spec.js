const {test,expect} = require('@playwright/test')

test('Opening Application', async ({page})=>{

await page.goto('https://demoblaze.com/');

const PageURL=await page.url();
console.log('The URL of the page is:',PageURL);
await expect(page).toHaveURL('https://demoblaze.com/')

const PageTitle=await page.title();
await expect(page).toHaveTitle('STORE');
console.log('The Title of the page is abc :',PageTitle)

page.close();


})