

const {test,expect}  =  require ('@playwright/test');



test.only('Browser Context Playwright test', async({browser}) => {

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://sso.teachable.com/secure/9521/identity/login/password?force=true');
    console.log(await page.title());
    await page.locator('#email').fill('rahulshettyacademy');
    await page.locator('[type = "password"]').fill("learning");
    await page.locator ('[value ="log in"]').click();
    await expect(page.locator('span.text-with-icon')).toContainText(" Your email or password is incorrect ");

});











test('page Playwright test', async({page}) =>

    {

    await page.goto("https://Google.com/");
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");

    });
