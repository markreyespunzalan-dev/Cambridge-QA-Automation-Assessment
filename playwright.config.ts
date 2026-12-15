import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

    // Specifies the folder containing the test scripts.
    testDir: './tests',

    // Maximum execution time allowed for each test.
    timeout: 30000,

    // Disables automatic retries when a test fails.
    retries: 0,

    // Displays test results in the terminal and generates an HTML report.
    reporter: [
        ['list'],
        ['html', { open: 'always' }],
    ],

    use: {
        // Base URL used when navigating with relative paths.
        baseURL: 'https://www.saucedemo.com',

        // Runs tests in headless mode by default.
        headless: true,

        // Captures a trace when a test is retried.
        trace: 'on-first-retry',

        // Captures screenshots when a test fails.
        screenshot: 'only-on-failure',

        // Retains video recordings when a test fails.
        video: 'retain-on-failure',
    },

    // Defines the browsers used to execute the test suite.
    projects: [
        {
            name: 'chromium',
            use: {
                ...devices['Desktop Chrome'],
                channel: 'chrome',
                headless: false,
                launchOptions: {
                    // Adds a delay between browser actions for easier observation.
                    slowMo: 500,
                },
            },
        },
        {
            name: 'firefox',
            use: { ...devices['Desktop Firefox'] },
        },
        {
            name: 'webkit',
            use: { ...devices['Desktop Safari'] },
        },
        {
            name: 'edge',
            use: {
                ...devices['Desktop Edge'],
                channel: 'msedge',
                headless: false,
                launchOptions: {
                    // Adds a delay between browser actions for easier observation.
                    slowMo: 500,
                },
            },
        },
    ],
});