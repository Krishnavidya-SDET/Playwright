# Playwright Krishnavidya - Automated Testing Suite

## Overview
This project contains automated end-to-end tests for the EcoQuest application using Playwright testing framework.

## Project Structure
```
Playwright_Krishnavidya/
├── tests/
│   ├── Login_Test.spec.js       # Login functionality tests
│   ├── UIBasictest.spec.js      # Basic UI tests
│   └── UIPrctice.spec.js        # UI practice tests
├── playwright.config.js          # Playwright configuration
├── package.json                  # Project dependencies
└── README.md                     # This file
```

## Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)
- Playwright Test Framework

## Installation
```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

## Test Cases

### Login Test (`Login_Test.spec.js`)
Tests the login functionality of the EcoQuest application.

**Test Scenario:**
- Navigates to the login page
- Enters valid credentials (email: test@email.com, password: test123)
- Clicks the submit button
- Verifies successful navigation to the dashboard
- Waits 3 seconds to view the dashboard

**Credentials:**
- Email: `test@email.com`
- Password: `test123`

## Running Tests

### Run all tests
```bash
npx playwright test
```

### Run specific test file
```bash
npx playwright test tests/Login_Test.spec.js
```

### Run tests in headed mode (visible browser)
```bash
npx playwright test tests/Login_Test.spec.js --headed
```

### Run tests in debug mode
```bash
npx playwright test tests/Login_Test.spec.js --debug
```

### Run tests in UI mode (interactive)
```bash
npx playwright test --ui
```

### Run tests with specific browser
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

## View Test Results

### Open HTML report
```bash
npx playwright show-report
```

## Configuration
The `playwright.config.js` file contains the following settings:
- **Test Directory:** `./tests`
- **Timeout:** 50 seconds
- **Browser:** Chromium
- **Headless Mode:** Disabled (browser visible during test)
- **Reporter:** HTML

## Test Application
- **URL:** https://eco-quest-wsxi.vercel.app
- **Login Page:** https://eco-quest-wsxi.vercel.app/login
- **Dashboard:** https://eco-quest-wsxi.vercel.app/dashboard

## Key Features
- Automated login flow testing
- Navigation verification
- Wait strategies for stable test execution
- Detailed HTML reporting

## Troubleshooting

### Tests not found
- Ensure test files have `.spec.js` or `.test.js` extension
- Verify `testDir` in `playwright.config.js` points to correct directory

### Browser doesn't open
- Check `headless` setting in config file
- Use `--headed` flag when running tests

### Login fails
- Verify credentials are correct
- Check if application URL is accessible
- Ensure network connection is stable

## Contributing
When adding new tests:
1. Use `.spec.js` extension for test files
2. Place test files in the `tests/` directory
3. Follow existing test structure and naming conventions
4. Add descriptive test names and comments

## License
[Your License Here]

## Contact
[Your Contact Information]
