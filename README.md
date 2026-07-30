# SauceDemo Playwright Automation Suite

An end-to-end test automation project for [SauceDemo](https://www.saucedemo.com)
built with Playwright and TypeScript, following the Page Object Model design pattern.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| Playwright | Test automation framework |
| TypeScript | Programming language |
| Page Object Model | Design pattern for maintainability |
| GitHub Actions | CI/CD — auto runs tests on every push |

---

## Project Structure
```
saucedemo-automation/
├── pages/
│ ├── LoginPage.ts # Login page elements and actions
│ ├── CartPage.ts # Cart page elements and actions
│ └── CheckoutPage.ts # Checkout page elements and actions
├── tests/
│ ├── login.test.ts # Login test cases
│ ├── cart.test.ts # Cart test cases
│ └── checkout.test.ts # Checkout test cases
├── .github/workflows/
│ └── playwright.yml # GitHub Actions CI/CD pipeline
└── playwright.config.ts # Playwright configuration
```

---

## Test Coverage

| Module | Test Cases | Status |
|---|---|---|
| Login | Valid login, Invalid password, Empty username | ✅ Passing |
| Cart | Add item, View cart, Remove item | ✅ Passing |
| Checkout | Complete checkout, Missing info validation | ✅ Passing |

**Total: 8 tests — all passing**

---

## How to Run Locally

**Install dependencies:**
```bash
npm install
npx playwright install
```

**Run all tests:**
```bash
npx playwright test --project=chromium
```

**View HTML report:**
```bash
npx playwright show-report
```

---

## CI/CD

Tests run automatically on every push via GitHub Actions.
Check the [Actions tab](../../actions) for latest results.

---

## Key Concepts Demonstrated

- Page Object Model (POM) for maintainable test structure
- data-test attribute selectors for stable element identification
- beforeEach hooks to avoid repeating setup steps
- Headless execution in CI/CD environment
- Screenshot capture on test failure

---

*Built as part of my QA Automation portfolio.*
*Connect with me on [LinkedIn](https://linkedin.com/in/avadhi)*