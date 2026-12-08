const{test,expect} = require('@playwright/test');

test.only('First Playwright test',async({page})=>{
   
    
   const products = page.locator(".card-body");
   const productname = "ZARA COAT 3";
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill("itsmetest@gmail.com");
    await page.locator("#userPassword").fill("Test12345*");
    await page.locator("#login").click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
    const alltitles = await page.locator(".card-body b").allTextContents();
    console.log(alltitles);
    const total = await products.count();
    console.log(total);

    for(let i=0;i<total;i++)
    {
       if(await products.nth(i).locator("b").textContent() === productname)
       {
         await products.nth(i).locator("text =  Add To Cart").click();
         break;
       }
    }

    await page.locator(`[routerlink*="cart"]`).click();
    await page.locator("div li").first().waitFor();
    const bool = await page.locator('h3:has-text("ZARA COAT 3")').isVisible();
    expect(bool).toBeTruthy();





await page.pause();

   })

   
