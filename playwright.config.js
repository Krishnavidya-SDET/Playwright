// @ts-check
const { defineConfig, devices } = require('@playwright/test');

/**
 * @see https://playwright.dev/docs/test-configuration
 */
module.exports = defineConfig({
  testDir: './tests',
  timeout: 50 * 1000, 
  expect: {
    timeout: 50 * 1000, // Timeout for expect() assertions
  },

  reporter: 'html',

  use: {
    browserName: 'chromium',
    headless: false
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
  },
});




