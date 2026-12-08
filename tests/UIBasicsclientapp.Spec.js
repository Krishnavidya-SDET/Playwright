const{test,expect}  = require ('@playwright/test');

test('First Playwright Test',async({page}) => {
  
 //   const page = await Context.newpage();
     
   
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator('#userEmail').fill("itsmetest@gmail.com");
    await page.locator("#userPassword").type("Test12345*");
    await page.locator("#login").click();
    //await expect(page).toHaveURL("https://rahulshettyacademy.com/client/#/dashboard/dash");

    //console.log(await cardTitles.first().textContent());
    //console.log(await cardTitles.nth(1).textContent());
     //await page.waitForLoadState('networkidle');
     //await page.locator(".card-body b").first().waitFor();
     await page.locator(".card-body b").last().waitFor();
     //const cardTitles = page.locator(".card-body b");
     
     const allTitles = await page.locator(".card-body b").allTextContents();

     console.log(allTitles);  
});
     
     
test("UI Controls",async({page})=>
{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const username = page.locator('#username');
    const password = page.locator('#password'); 
    const login = page.locator('#signInBtn');
    const dropdown = page.locator("select.form-control");
    const documentlink = page.locator("[href*='documents-request']");
    await dropdown.selectOption("consult");
    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click();
    await expect(page.locator(".radiotextsty").last()).toBeChecked();
    console.log(await page.locator(".radiotextsty").last().isChecked());
    await page.locator("#terms").click();
    await expect(page.locator("#terms")).toBeChecked();
    await page.locator("#terms").uncheck();
    expect(await page.locator("#terms").ischecked).toBeFalsy();
    await expect(page.locator("[href*='documents-request']")).toHaveAttribute("class","blinkingText");

    //await page.pause();


});

test.only("child windows handling",async({browser})=>
{
 const context = await browser.newContext();
 const page = await context.newPage(); 
 const username = page.locator('#username');
 await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
 const documentLink = page.locator("[href*='documents-request']");

 const [newPage] = await Promise.all([context.waitForEvent('page'),
  documentLink.click()])

  const text = await newPage.locator(".red").textContent();
  const arraytext =text.split("@");
  const domain = arraytext[1].split(" ")[0];
  console.log(domain);
  console.log(arraytext);
  console.log(text);
  await page.locator("#username").fill(domain);
  console.log(await page.locator("#username").inputValue());

  


});


