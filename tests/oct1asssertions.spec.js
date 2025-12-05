const {test, expect} = require('@playwright/test')
test('Assertions', async ({page})=>{
  await  page.goto('https://demo.nopcommerce.com/register')
  
  await expect(page).toHaveURL('https://demo.nopcommerce.com/register')
  await expect(page).toHaveTitle('nopCommerce demo store. Register')
  const Logo=await page.getByAltText('nopCommerce demo store')
  await expect(Logo).toBeVisible();
const MaleRadiobtn= await page.locator('#gender-male')
await MaleRadiobtn.click();
await expect(MaleRadiobtn).toBeChecked();


const CheckBox = await page.locator('#Newsletter')
await expect(CheckBox).toBeChecked();



})