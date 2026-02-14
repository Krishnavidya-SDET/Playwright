const {test, expect}  =  require ('@playwright/test');


test.only('First Playwright test',async({browser})=> {

   const context = await browser.newContext();
   const page = await context.newPage();
   await page.goto("https://rahulshettyacademy.com/locatorspractice/");
    await console.log(await page.title());
    await page.locator('#inputUsername').fill("rahulshetty");
    await page.locator('[type = "password"]').fill("Learning");
    await page.locator('[class="submit signInBtn"]').click();
    console.log(await page.locator('[class ="error"]').textContent()); 
    await expect(page.locator('[class ="error"]')).toContainText('Incorrect');

   


    
});



test('page playwright test ',async({page})=>
{
    await page.goto("https://Google.com/");
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");
    });




