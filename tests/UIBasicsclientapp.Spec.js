const{test,expect}  = require ('@playwright/test');

test.only('First Playwright Test',async({page}) => {
  
 //   const page = await Context.newpage();
    const cardTitles = page.locator(".card-body b");
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator('#userEmail').fill("itsmetest@gmail.com");
    await page.locator("#userPassword").type("Test12345*");
     await page.locator("#login").click();
     await expect(page).toHaveURL("https://rahulshettyacademy.com/client/#/dashboard/dash");

    // console.log(await cardTitles.first().textContent());
     //console.log(await cardTitles.nth(1).textContent());
     const allTitles = await cardTitles.allTextContents();
     console.log(allTitles);

});




