# 🎭 Playwright Automation Framework - Kelly Blue Book Instant Cash Offer

A **clean, production-ready** Playwright automation framework for testing the **Kelly Blue Book Instant Cash Offer** web application.

**Built with:** TypeScript, Playwright, Page Object Model, Data-Driven Testing

---

## 🚀 Quick Start

### 1. Prerequisites
- **Node.js** v16+ installed
- Install dependencies:
```bash
npm install
```

### 2. Run Tests

**Run all tests:**
```bash
npx playwright test
```

**Run with browser visible (headed mode):**
```bash
npx playwright test --headed
```

**Run single test file:**
```bash
npx playwright test tests/ui/KBBHappyPath.spec.ts
```

**View test report:**
```bash
npx playwright show-report
```

---

## 📂 Project Structure

```
📦 Playwright_Framework
├── 📁 pages/                      ← Page Objects (Selectors + Methods)
│   ├── BasePage.ts                ← Base class with common helper methods
│   ├── LandingPage.ts             ← VIN & Mileage entry (merged)
│   ├── VehicleDetailsPage.ts      ← Vehicle details (keys, modifications)
│   ├── VehicleConditionPage.ts    ← Hood condition assessment with switch/case
│   ├── ImageUploadPage.ts         ← Vehicle image uploads
│   ├── YourInfoPage.ts            ← User contact information
│   ├── OfferCertificatePage.ts    ← Offer confirmation page
│   └── VehicleHistoryPage.ts      ← Reserved for future use
│
├── 📁 tests/
│   └── ui/
│       └── KBBHappyPath.spec.ts   ← Main test suite with test steps
│
├── 📁 fixtures/
│   └── testFixtures.ts            ← Custom fixtures with pre-initialized page objects
│
├── 📁 utils/
│   ├── data.util.ts               ← Load JSON test data files
│   └── logger.util.ts             ← Logging utilities for debugging
│
├── 📁 test-data/
│   ├── happyCaseData.json         ← Test data for happy path
│   └── images/                    ← Test vehicle images (front, rear, sides, etc)
│
├── playwright.config.ts           ← Playwright configuration & settings
├── tsconfig.json                  ← TypeScript configuration
├── package.json                   ← Dependencies & npm scripts
└── .gitignore                     ← Git ignore rules
```

---

## 🏗️ Architecture Overview

### Page Object Model (POM)
Each page is a separate class that encapsulates:
- **Locators**: CSS/XPath selectors
- **Methods**: User interactions (click, fill, upload)
- **Workflows**: High-level actions (e.g., `completeVinEntryForm()`)

```typescript
// Example: LandingPage
export class LandingPage extends BasePage {
  private readonly vinInput: Locator;
  private readonly startMyOfferButton: Locator;

  async completeVinEntryForm(vin: string) {
    await this.fill(this.vinInput, vin);
    await this.click(this.startMyOfferButton);
  }
}
```

### Test Steps with `test.step()`
Tests use Playwright's `test.step()` for visual reporting:
```typescript
await test.step('Step 2: Enter VIN', async () => {
  await landingPage.completeVinEntryForm(data.happyCase.vehicleInfo.vin);
});
```

Each step appears in the HTML report for easy debugging.

### Switch/Case for Dynamic Behavior
Page objects use TypeScript switch statements for flexible option selection:
```typescript
async selectHoodDamageOptions(options: HoodDamageOption[]) {
  for (const option of options) {
    const checkbox = this.hoodDamageCheckboxes[option];
    await this.click(checkbox);
  }
}
```

---

## 📖 Test Flow (Happy Path)

The main test in `KBBHappyPath.spec.ts` follows this flowchart:

```
Step 1: Navigate Landing Page
   ↓
Step 2: Enter VIN
   ↓
Step 3: Enter Mileage
   ↓
Step 4: Complete Vehicle Details (keys, modifications)
   ↓
Step 5: Upload Vehicle Images (front, rear, sides, dashboard, seating)
   ↓
Step 6: Assess Vehicle Condition (hood damage selection)
   ↓
Step 7: Enter User Info (name, email, phone, zipcode)
   ↓
Step 8: Verify Offer Certificate (success assertion)
```

---

## 🛠️ Key Features

### ✅ Page Object Pattern
- Centralized selector management
- Reusable methods across tests
- Easy maintenance when UI changes

### ✅ Custom Fixtures
- Pre-initialized page objects
- Clean test syntax: `landingPage.navigate(url)`
- No boilerplate in tests

### ✅ Data-Driven Testing
- Load test cases from `happyCaseData.json`
- Run same test with multiple datasets
- Easy to add new test scenarios

### ✅ Test Steps & Reporting
- `test.step()` for visual breakdown
- HTML report with screenshots/videos
- Clear failure messages

### ✅ TypeScript Support
- Type safety for options/values
- IntelliSense in IDE
- Compile-time error detection

---

## 📝 How to Add New Tests

### 1. Create Test Data
Add to `test-data/happyCaseData.json`:
```json
{
  "happyCase": {
    "vehicleInfo": { "vin": "XXXXXX", "mileage": "100000" },
    "vehicleCondition": { "hoodDings": "2" },
    ...
  }
}
```

### 2. Write Test in Spec File
```typescript
await test.step('New Step Name', async () => {
  await pageObject.methodName(data);
});
```

### 3. Run Test
```bash
npx playwright test --headed
```

---

## 🔍 Debugging

### View Test Report
```bash
npx playwright show-report
```
Shows screenshots, videos, and detailed logs.

### Run in Debug Mode
```bash
npx playwright test --debug
```
Opens Playwright Inspector to step through code.

### Enable Verbose Logging
Set in `playwright.config.ts`:
```typescript
use: {
  trace: 'on-first-retry',
  screenshot: 'only-on-failure',
  video: 'retain-on-failure'
}
```

---

## 📦 Dependencies

| Tool | Purpose |
|------|---------|
| **@playwright/test** | Browser automation & testing framework |
| **TypeScript** | Type safety & better IDE support |
| **Node.js** | Runtime environment |

Install all: `npm install`

---

## ⚙️ Configuration

### Browser Settings (`playwright.config.ts`)
- Default browser: Chromium
- Timeout: 30 seconds per action
- Retry: 0 (customize as needed)
- Parallel workers: 1 (can increase)

### Test Data Format (`test-data/happyCaseData.json`)
- JSON structure matches test fixture usage
- Easy to add edge cases
- Supports arrays for parameterized tests

---

## 🎯 Best Practices

✅ **DO:**
- Use Page Objects for all selectors
- Keep test data in JSON files
- Use `test.step()` for clarity
- Add type definitions for options

❌ **DON'T:**
- Hard-code selectors in test files
- Mix UI logic with business logic
- Skip step descriptions
- Use generic names like "click button"

---

## 🤝 Contributing

When adding new features:
1. Create corresponding Page Object class
2. Add methods with clear names
3. Document complex logic
4. Add test data examples
5. Test thoroughly before commit

---

## 📞 Support

For questions or issues:
- Check existing test examples
- Review Page Object method documentation
- Run `npx playwright test --debug` for troubleshooting

---

**Last Updated:** March 29, 2026  
**Framework Version:** 1.0 (Clean Architecture)

        await this.fill(LoginPage.LOCATORS.USERNAME, username);
        await this.fill(LoginPage.LOCATORS.PASSWORD, password);
        await this.click(LoginPage.LOCATORS.LOGIN_BTN);
    }
}
```

### Test Data Driven
```typescript
// Separate test data from test logic
const testData = [
    { username: 'admin', password: '123', expected: 'success' },
    { username: 'admin', password: 'wrong', expected: 'error' }
];

testData.forEach(data => {
    test(`Login: ${data.username}`, async ({ loginPage }) => {
        await loginPage.login(data.username, data.password);
        // verify
    });
});
```

### AAA Pattern (Arrange-Act-Assert)
```typescript
test('Register flow', async ({ registerPage }) => {
    // 🔵 ARRANGE - setup
    await registerPage.open();
    
    // 🟡 ACT - perform action
    await registerPage.fillForm(testData);
    await registerPage.submit();
    
    // 🟢 ASSERT - verify result
    expect(await registerPage.isSuccess()).toBe(true);
});
```

---

## ⚡ Common Tasks

### Run a specific test
```bash
npx playwright test tests/ui/register.spec.ts
```

### Run with browser visible
```bash
npx playwright test --headed
```

### Debug mode (interactive)
```bash
npx playwright test --debug
```

### Run specific test by name
```bash
npx playwright test -g "Register user"
```

### View report
```bash
npx playwright show-report
```

---

## 🎓 Add Your First Test

### 4-Step Quick Guide

**Step 1:** Create page object (`pages/mypage.page.ts`)
```typescript
import { BasePage } from './BasePage';

export class MyPage extends BasePage {
    private static readonly LOCATORS = {
        FIELD: '#selector',
        BUTTON: '#btn'
    };
    
    async fillField(value: string) {
        await this.fill(MyPage.LOCATORS.FIELD, value);
    }
}
```

**Step 2:** Create test data (`test-data/myflow.json`)
```json
[{ "field": "value" }]
```

**Step 3:** Create test file (`tests/ui/myflow.spec.ts`)
```typescript
import { test, expect } from '../../fixtures/testFixtures';
import { loadJsonData } from '../../utils/data.util';

const data = loadJsonData('./test-data/myflow.json');

test.describe('My Tests', () => {
    data.forEach((d: any) => {
        test(`Test ${d.field}`, async ({ myPage }) => {
            await myPage.fillField(d.field);
            // verify
        });
    });
});
```

**Step 4:** Register in fixture (`fixtures/testFixtures.ts`)
```typescript
import { MyPage } from '../pages/mypage.page';

type TestFixtures = { myPage: MyPage };

export const test = base.extend<TestFixtures>({
    myPage: async ({ page }, use) => {
        await use(new MyPage(page));
    }
});
```

**Run it:**
```bash
npx playwright test --headed
```

---

## 🚨 Troubleshooting

### "Module not found" error
- Check file path spelling
- Verify file exists
- Check import statements match actual file names

### "Element not found"
- Use DevTools (F12) to inspect selector
- Update selector in LOCATORS
- test might be running too fast; add wait

### Test times out
- Element takes longer to appear
- Add: `await this.waitForVisible(selector)` before interact

### "Test failed but not sure why"
- Run with `--headed` to watch execution
- Add `console.log()` statements
- Check `test-results/` for screenshots

---

## 📖 Reference

| Document | Purpose |
|----------|---------|
| **QUICK_REFERENCE.md** | 2-minute cheat sheet |
| **FRAMEWORK_GUIDE.md** | Complete documentation |
| **EXAMPLE_END_TO_END.md** | Detailed step-by-step |
| **pages/register.page.ts** | Real implementation |
| **tests/ui/register.spec.ts** | Real test example |

---

## 🎯 Learning Path

1. **Day 1:** Read QUICK_REFERENCE.md + Run existing tests
2. **Day 2:** Read FRAMEWORK_GUIDE.md + Understand structure
3. **Day 3:** Follow EXAMPLE_END_TO_END.md + Add your first test
4. **Day 4+:** Write tests independently, refer to docs when needed

---

## 💡 Key Principles

✅ **Separate concerns:**
- Selectors in LOCATORS
- Actions in page methods
- Test logic in test files
- Test data in JSON

✅ **Keep tests simple:**
- 1 test = 1 scenario
- Use AAA pattern
- Clear naming
- No hardcoded values

✅ **Reuse code:**
- BasePage for common methods
- Page objects for UI interactions
- Test data files for scenarios

---

## 🔧 Available Base Methods

From `BasePage.ts`, all page objects have:

```typescript
await this.navigate(url)              // Go to URL
await this.click(selector)            // Click element
await this.fill(selector, value)      // Type text
await this.getText(selector)          // Get text
await this.isVisible(selector)        // Check visibility
await this.waitForVisible(selector)   // Wait for element
await this.hover(selector)            // Hover element
```

---

## 📊 Example Test Execution

```
Input: npx playwright test tests/ui/register.spec.ts --headed

Process:
1. Load fixture testFixtures.ts
2. Initialize RegisterPage
3. Load test data from register.json
4. Run each test case:
   - beforeEach: open page
   - foreach data: run test
   - fill form with data
   - submit
   - verify success
   - afterEach: screenshot if failed
5. Generate report

Output:
✓ Register user with username "automation_user"
✓ Register user with username "test_user_female"
2 passed
```

---

## 🚀 Your Next Steps

### Right Now
1. Run: `npx playwright test --headed`
2. Watch the test execute
3. Check `playwright-report/index.html`

### This Week
1. Read all 3 markdown files
2. Add your first test
3. Make sure it passes
4. Share with team

### Ongoing
1. Add more test flows
2. Review framework regularly
3. Keep test data updated
4. Share knowledge with team

---

## 💬 Remember

This framework teaches:
- ✅ How to structure test automation
- ✅ How to maintain tests over time
- ✅ How to add tests without rewriting framework
- ✅ How junior devs can write tests independently

**You're not just learning Playwright, you're learning how to write scalable, maintainable test automation!**

---

## 📞 Quick Help

**Stuck?**
1. Check QUICK_REFERENCE.md (2 min answer)
2. Check FRAMEWORK_GUIDE.md (detailed answer)
3. Check EXAMPLE_END_TO_END.md (hands-on answer)

**Want to:**
- **Add test** → See Step 1-4 in this README
- **Understand flow** → Read FRAMEWORK_GUIDE.md
- **Copy template** → Check EXAMPLE_END_TO_END.md
- **Quick commands** → See QUICK_REFERENCE.md

---

## 🎉 You're Ready!

Now go test something! 🧪

```bash
npx playwright test --headed
```

Happy testing! 🚀
