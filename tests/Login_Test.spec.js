const {test,expect}  =  require ('@playwright/test');

test.describe('Ecoquest loginpage Test suite', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to login page before each test
    await page.goto('https://eco-quest-wsxi.vercel.app/login');
    
  });  



  test('Successful login with valid credentials', async ({ page }) => {
    // Locate and fill email field
    await page.fill('input[placeholder="Email"]', 'test@email.com');
    // Locate and fill password field
    await page.fill('input[placeholder="Password"]', 'test123');
    // Click login button and wait for navigation
    await Promise.all([
      page.waitForURL('https://eco-quest-wsxi.vercel.app/dashboard'),
      page.click('button[type="submit"]')
    ]);
    
    // Verify successful login and dashboard is loaded
    await expect(page).toHaveURL('https://eco-quest-wsxi.vercel.app/dashboard');
    
    // Wait a bit to see the dashboard
    await page.waitForTimeout(3000);
  });

});

