const {test,expect}  =  require ('@playwright/test');

test.only('Login page test practice', async({page})=>{


    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await page.locator('#username').type("rahulshettyacademy");
    await page.locator('#password').type('Learning@830$3mK2');
    const dropdown = page.locator('select.form-control');
    await dropdown.selectOption("Student");
    await page.locator('.radiotextsty').last().click();
    await page.locator('#okayBtn').click();
    await page.locator('#terms').check();
    await page.locator('#signInBtn').click();
    console.log( await page.locator('.radiotextsty').last().isChecked());
   
    await expect(page.locator(".radiotextsty").last()).toBeChecked();
 //   await page.pause();


    });
    
