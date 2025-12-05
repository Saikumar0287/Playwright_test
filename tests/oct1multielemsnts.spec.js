const {test, expect} = require('@playwright/test')
   test('Multi Elements',async ({page})=>{
   await page.goto('https://v2.emedevents.com/profession/Physician');
     const PageLinks= await page.$$("//div[@class='Mandtory_card secondcard']")
      for(const plink of PageLinks)
      {
        const pageText=  await plink.textContent();
        console.log(pageText)
      }
     
   }
)