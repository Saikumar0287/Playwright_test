const {test,expect} = require('@playwright/test')

test('Multiple Locators', async ({page})=>{

  await  page.goto('https://v2.emedevents.com/internal-medicine');

const  links=await page.$$('a');
for(const link of links)
{
 const LinkText= await link.textContent();
 console.log(LinkText);
}

})