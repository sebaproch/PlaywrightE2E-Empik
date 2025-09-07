# Empik.com Test Automation Suite

Overview
Automated test suite for Empik.com e-commerce platform using Playwright and TypeScript. The project implements Page Object Model pattern for maintainable and scalable test automation.

## Features

Page Object Model architecture for better code organization
TypeScript for type safety and better IDE support
Playwright for reliable cross-browser testing
Cookie handling and GDPR compliance automation
Shopping cart functionality testing
Price comparison and validation

## Test Scenarios

1. Homepage Verification

Navigates to Empik.com
Accepts cookies/GDPR banner
Verifies page title

2. Book Price Analysis

Opens Books section
Navigates to "New Books" category
Calculates price difference between most expensive and cheapest books
Validates pricing data integrity

3. Shopping Cart Workflow

Searches and selects random product
Adds product to shopping cart
Verifies cart counter in header
Sets recruitment cookie (rekrutacja=2025)
Navigates to cart page
Validates product name and quantity in cart

## Project Structure

```
├── enums/
│   └── Quantity.ts             # Quantity enumeration constants
├── pages/
│   ├── BooksPage.ts            # Books section functionality and price operations
│   ├── CartPage.ts             # Shopping cart page operations and validations
│   ├── HomePage.ts             # Main page interactions
│   └── ShoppingPage.ts         # Product search and cart operations
├── tests/
│   └── empik.spec.ts           # Main test specifications and scenarios
├── utils/
│   ├── helpers.ts              # Common helper functions and utilities
│   └── PriceUtils.ts           # Price calculation and comparison utilities
├── playwright-report/          # Generated HTML test reports
├── test-results/               # Screenshots and videos from failed tests
├── node_modules/               # Project dependencies
├── .gitignore                  # Git ignore patterns
├── .prettierignore             # Prettier ignore patterns
├── .prettierrc                 # Prettier code formatting rules
├── eslint.config.js            # ESLint configuration and rules
├── package-lock.json           # Project dependencies
├── package.json                # Project dependencies and scripts
├── playwright.config.ts        # Playwright test runner configuration
└── README.md                   # Project documentation
```

## Prerequisites

```
Node.js (version 16 or higher)
npm or yarn package manager
```

## Installation

### Clone the repository:

```
git clone <repository-url>
cd <project folder name>
```

### Install dependencies:

npm install

### Install Playwright browsers:

npx playwright install

## Configuration

### Playwright Config

```
import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  timeout: 90000,
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    // baseURL: 'http://localhost:3000',
    screenshot: 'only-on-failure',
    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
```

## Running Tests

### All Tests

npm test
or
npx playwright test

### Specific Test

npx playwright test empik.spec.ts

### With UI Mode

npx playwright test --ui

### Headed Mode (Browser Visible)

npx playwright test --headed

### Generate Report

npx playwright show-report

## Page Objects

#### HomePage

navigateToHomePage() - Opens Empik.com
acceptCookies() - Handles GDPR banner
verifyPageTitle() - Validates page title
openBooksMenu() - Opens books navigation
clickNewBooks() - Clicks new books section

#### BooksPage

verifyPriceDifference() - Calculates price differences between books

#### ShoppingPage

searchAndSelectRandomProduct() - Finds and selects random product
addProductToCart() - Adds product to cart
verifyCartCounterInHeader() - Validates cart counter in header
setCookie() - Sets recruitment cookie
gotToCart() - Navigates to cart

#### CartPage

verifyQuantityCounterInCart() - Validates quantity in cart
getProductTitle() - Retrieves product name from cart

## Best Practices Implemented

Error Handling: Try-catch blocks for robust test execution
Wait Strategies: Proper element waiting
Null Safety: Null-safe text operations
Cookie Management: Automated GDPR compliance
Cleanup: Proper browser and page closure after tests

## Reporting

Test results are generated in:

playwright-report/ - HTML report
test-results/ - Screenshots on failure

## License

This project is for educational and testing purposes only.
