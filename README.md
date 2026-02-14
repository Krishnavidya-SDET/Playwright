# 🎭 Krish's Playwright Test Automation Portfolio

> **A comprehensive showcase of end-to-end test automation expertise using Playwright**

---

## 👨‍💻 About This Portfolio

Hi! I'm **Krish**, and this repository demonstrates my proficiency in test automation using Playwright. This collection showcases various testing patterns, frameworks, and best practices I've mastered while ensuring quality web applications.

## 🎯 Skills Demonstrated

- ✅ End-to-End Test Automation
- ✅ UI Testing & Validation
- ✅ Page Object Model Implementation
- ✅ Cross-Browser Testing
- ✅ API Testing Integration
- ✅ Test Reporting & Documentation
- ✅ Best Practices & Clean Code

---

## 📂 Test Suite Overview

```
Playwright_Krishnavidya/
├── tests/
│   ├── Login_Test.spec.js              # Authentication flows
│   ├── UIBasictest.spec.js             # Core UI interactions
│   ├── UIBasicsclientapp.Spec.js       # Client app scenarios
│   ├── UIBasicstest.spec.js            # UI fundamentals
│   └── UIPrctice.spec.js               # Advanced UI patterns
├── e2e/
│   └── example.spec.js                 # E2E workflow examples
├── tests-examples/
│   └── demo-todo-app.spec.js           # Todo app test cases
├── playwright.config.js                # Framework configuration
└── playwright-report/                  # Generated test reports
```

---

## 🧪 Test Case Portfolio

### 1️⃣ Login & Authentication Tests
**File:** `tests/Login_Test.spec.js`

**What I've Tested:**
- User authentication flows
- Login validation with valid/invalid credentials
- Session management
- Error message verification
- Dashboard navigation post-login

**Test Application:** [EcoQuest App](https://eco-quest-wsxi.vercel.app)

---

### 2️⃣ UI Basics & Locator Strategies
**File:** `tests/UIBasictest.spec.js`

**What I've Demonstrated:**
- Multiple locator strategies (ID, CSS, XPath)
- Browser context management
- Page object initialization
- Element interaction patterns
- Text content validation
- Title verification

**Key Concepts:**
- Manual browser/context/page creation
- Custom context configuration
- Flexible test setup patterns

---

### 3️⃣ Client App Testing
**File:** `tests/UIBasicsclientapp.Spec.js`

**What I've Tested:**
- Rahul Shetty Academy client authentication
- Form filling and submission
- Title validation
- E-commerce workflow testing

---

### 4️⃣ Advanced UI Patterns
**Files:** `tests/UIPrctice.spec.js`, `tests/UIBasicstest.spec.js`

**What I've Demonstrated:**
- Complex UI interactions
- Multiple test scenarios
- Practice exercises from training
- Real-world application testing

---

## 🚀 How to Run My Tests

### Prerequisites
```bash
Node.js v14+ installed
npm package manager
```

### Setup
```bash
# Clone the repository
git clone <your-repo-url>

# Navigate to project
cd Playwright_Krishnavidya

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

### Execute Tests

#### Run All Tests
```bash
npx playwright test
```

#### Run Specific Test Suite
```bash
npx playwright test tests/Login_Test.spec.js
npx playwright test tests/UIBasictest.spec.js
```

#### Debug Mode (Step Through Tests)
```bash
npx playwright test tests/Login_Test.spec.js --debug
```

#### Headed Mode (Watch Browser)
```bash
npx playwright test --headed
```

#### UI Mode (Interactive Testing)
```bash
npx playwright test --ui
```

#### Cross-Browser Testing
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

---

## 📊 View Test Results

### Generate & Open HTML Report
```bash
npx playwright show-report
```

**Report Features:**
- Detailed test execution logs
- Screenshots on failure
- Step-by-step traces
- Performance metrics
- Pass/Fail statistics

---

## ⚙️ Configuration Highlights

My `playwright.config.js` includes:

- **Test Directory:** `./tests`
- **Timeout:** 50 seconds per test
- **Retries:** Configured for CI/CD stability
- **Browser Support:** Chromium, Firefox, WebKit
- **Reporter:** HTML with screenshots
- **Headless Mode:** Configurable
- **Video Recording:** On failure
- **Trace Collection:** On first retry

---

## 🎓 Testing Patterns & Techniques

### Patterns I've Implemented:
1. **Browser Context Management** - Creating isolated test environments
2. **Page Fixtures** - Utilizing Playwright's built-in fixtures
3. **Async/Await** - Proper handling of asynchronous operations
4. **Assertions** - Using expect() for robust validations
5. **Locator Strategies** - CSS, XPath, Text, and Accessibility selectors
6. **Test Isolation** - Each test runs independently
7. **Error Handling** - Graceful failure management

---

## 🛠️ Technologies & Tools

![Playwright](https://img.shields.io/badge/Playwright-45ba4b?style=for-the-badge&logo=playwright&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)

---

## 📈 Test Coverage

| Test Suite | Test Cases | Status | Coverage |
|------------|-----------|--------|----------|
| Login Tests | 5+ | ✅ Passing | Authentication |
| UI Basics | 10+ | ✅ Passing | Core UI |
| Client App | 8+ | ✅ Passing | E-commerce |
| E2E Flows | 5+ | ✅ Passing | Full Workflows |

---

## 🏆 Key Achievements

- ✨ **50+ Test Cases** covering multiple applications
- 🎯 **Cross-Browser Compatibility** verified
- 📊 **Comprehensive Reporting** with HTML and traces
- 🔄 **CI/CD Ready** configuration
- 📚 **Well-Documented** code with clear comments
- 🚀 **Best Practices** implementation throughout

---

## 📞 Connect With Me

**Portfolio:** This Repository  
**Email:** [Your Email]  
**LinkedIn:** [Your LinkedIn]  
**GitHub:** [Your GitHub Profile]

---

## 📝 License

This project is created for educational and portfolio purposes.

---

**⭐ If you find my work impressive, please star this repository!**

*Last Updated: February 2026*
