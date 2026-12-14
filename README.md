
# Cambridge QA Automation Assessment

## Project Overview

This project contains automated test scripts for the SauceDemo website using TypeScript and Playwright. It follows the Page Object Model (POM) design pattern.

**Test URL:** https://www.saucedemo.com/

## Prerequisites

- Node.js v18 or later
- npm
- Visual Studio Code (or any preferred IDE)

## Installation

Install project dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Project Structure

```text
QA Practice/
├── tests/
│   └── example.spec.ts
├── pages/
│   ├── BasePage.ts
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── test-data/
│   └── credentials.ts
├── utils/
│   └── browser.ts
├── playwright.config.ts
├── tsconfig.json
├── package.json
├── package-lock.json
└── README.md
```

## Test Scenarios

The project implements five required scenarios and three additional stretch goals.

### Required Test Scenarios

1. Username is required error
2. Password is required error
3. Both username and password are required
4. Successful Login
5. Successful Logout

### Additional Stretch Goals

6. Add Item to Cart
7. Remove Item from Cart
8. Complete Checkout

## Running Tests

Run all configured browsers:

```bash
npm test
```

Run tests on Chromium:

```bash
npm run test:chromium
```

Run tests on Firefox:

```bash
npm run test:firefox
```

Run tests on WebKit:

```bash
npm run test:webkit
```

Run tests on Microsoft Edge:

```bash
npm run test:edge
```

Run tests in debug mode:

```bash
npm run test:debug
```

## HTML Test Report

Open the latest Playwright HTML report:

```bash
npm run report
```

The HTML report is also configured to open automatically after test execution.

## Test Results

All eight test scenarios passed on:

- Chromium project using Google Chrome (8/8 passed)
- Microsoft Edge (8/8 passed)

Firefox and WebKit could not launch due to missing host system dependencies:

- Firefox: Missing `nss3.dll`
- WebKit: Missing required browser libraries, including `webkit2.dll`

These are environment-related browser launch issues, not test assertion failures.
