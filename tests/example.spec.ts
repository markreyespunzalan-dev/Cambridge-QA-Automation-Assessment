
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { credentials } from '../test-data/credentials';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

// PRECONDITION: Open SauceDemo before every test
test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate('/');
});

// TEST 1: Username is required
test('Username is required error', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.enterPassword(credentials.validPassword);
    await loginPage.clickLogin();

    await expect(loginPage.getErrorMessageLocator()).toHaveText('Epic sadface: Username is required');
});

// TEST 2: Password is required
test('Password is required error', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.enterUsername(credentials.validUsername);
    await loginPage.clickLogin();

    await expect(loginPage.getErrorMessageLocator()).toHaveText('Epic sadface: Password is required');
});

// TEST 3: Both username and password are empty
test('Both username and password are required', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.clickLogin();

    await expect(loginPage.getErrorMessageLocator()).toHaveText('Epic sadface: Username is required');
});

// TEST 4: Successful Login
test('Successful Login', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(
        credentials.validUsername,
        credentials.validPassword
);

    const inventoryPage = new InventoryPage(page);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.getInventoryTitle()).toHaveText('Products');
});

// TEST 5: Successful Logout
test('Successful Logout', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.login(
        credentials.validUsername,
        credentials.validPassword
);
    await inventoryPage.logout();

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.locator('#login-button')).toBeVisible();
});

// TEST 6: Add Item to Cart
test('Successfully add item to cart', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.login(
        credentials.validUsername,
        credentials.validPassword
    );

    await inventoryPage.addItemToCart();

    await expect(inventoryPage.getCartBadge()).toHaveText('1');
});


 // TEST 7: Remove Item from Cart
test('Successfully remove item from cart', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await loginPage.login(
        credentials.validUsername,
        credentials.validPassword
    );

    await inventoryPage.addItemToCart();
    await inventoryPage.openCart();
    await cartPage.removeItem();

    await expect(cartPage.getCartItem()).toHaveCount(0);
    await expect(inventoryPage.getCartBadge()).toHaveCount(0);
});


 // TEST 8: Complete Checkout
test('Successfully complete checkout', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const checkoutPage = new CheckoutPage(page);

    await loginPage.login(
        credentials.validUsername,
        credentials.validPassword
    );

    await inventoryPage.addItemToCart();
    await inventoryPage.openCart();

    await page.locator('#checkout').click();

    await checkoutPage.enterCustomerInformation(
        'Mark',
        'QA Tester',
        '1000'
    );

    await checkoutPage.continueCheckout();

    await expect(page).toHaveURL(/checkout-step-two.html/);

    await checkoutPage.finishCheckout();

    await expect(checkoutPage.getConfirmationMessage())
        .toHaveText('Thank you for your order!');
});

