const {test, expect}  =  require ('@playwright/test');


test.only('First Playwright test',async({browser})=> {

   const context = await browser.newContext();
   const page = await context.newPage();
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   const username = page.locator('#username');
   const signIn = page.locator('#signInBtn');
   const cardtitles = page.locator(".card-body a");
    await console.log(await page.title());
    await username.fill("rahulshettyacademy");
    await page.locator('[name="password"]').fill("Learning@830$3mK2");
    await signIn.click();
    await expect(page).toHaveURL('https://rahulshettyacademy.com/angularpractice/shop');
    //console.log(await page.locator('[class ="error"]').textContent()); 
    //await expect(page.locator('[class ="error"]')).toContainText('Incorrect');

    //await username.fill("");
    //await username.fill("rahulshettyacademy");
    //await signIn.click();

    console.log(await cardtitles.first().textContent());
    console.log(await cardtitles.nth(1).textContent());
    const alltitles = await cardtitles.allTextContents();
    console.log(alltitles);
    
    


    
});








