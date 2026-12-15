import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { credentials } from '../test-data/credentials';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

// PRECONDITION: Navigate to SauceDemo before each test.
test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate('/');
});

// TEST 1: Verify that an error appears when the username is empty.
test('Username is required error', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Enter a password but leave the username field empty.
    await loginPage.enterPassword(credentials.validPassword);
    await loginPage.clickLogin();

    // Verify that the application displays the username-required error.
    await expect(loginPage.getErrorMessageLocator())
        .toHaveText('Epic sadface: Username is required');
});

// TEST 2: Verify that an error appears when the password is empty.
test('Password is required error', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Enter a username but leave the password field empty.
    await loginPage.enterUsername(credentials.validUsername);
    await loginPage.clickLogin();

    // Verify that the application displays the password-required error.
    await expect(loginPage.getErrorMessageLocator())
        .toHaveText('Epic sadface: Password is required');
});

// TEST 3: Verify the validation when both fields are empty.
test('Both username and password are required', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Submit the login form without entering any credentials.
    await loginPage.clickLogin();

    // Verify that the username-required error is displayed first.
    await expect(loginPage.getErrorMessageLocator())
        .toHaveText('Epic sadface: Username is required');
});

// TEST 4: Verify that a user can successfully log in.
test('Successful Login', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Log in using valid test credentials.
    await loginPage.login(
        credentials.validUsername,
        credentials.validPassword
    );

    const inventoryPage = new InventoryPage(page);

    // Verify successful navigation to the inventory page.
    await expect(page).toHaveURL(/inventory\.html/);

    // Verify that the inventory page displays the Products title.
    await expect(inventoryPage.getInventoryTitle()).toHaveText('Products');
});

// TEST 5: Verify that a logged-in user can successfully log out.
test('Successful Logout', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    // Log in using valid test credentials.
    await loginPage.login(
        credentials.validUsername,
        credentials.validPassword
    );

    // Perform the logout action from the inventory page.
    await inventoryPage.logout();

    // Verify that the user is redirected to the login page.
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.locator('#login-button')).toBeVisible();
});

// TEST 6: Verify that an item can be added to the shopping cart.
test('Successfully add item to cart', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    // Log in using valid test credentials.
    await loginPage.login(
        credentials.validUsername,
        credentials.validPassword
    );

    // Add an item from the inventory page to the cart.
    await inventoryPage.addItemToCart();

    // Verify that the cart badge displays one item.
    await expect(inventoryPage.getCartBadge()).toHaveText('1');
});

// TEST 7: Verify that an item can be removed from the shopping cart.
test('Successfully remove item from cart', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    // Log in using valid test credentials.
    await loginPage.login(
        credentials.validUsername,
        credentials.validPassword
    );

    // Add an item and navigate to the shopping cart.
    await inventoryPage.addItemToCart();
    await inventoryPage.openCart();

    // Remove the item from the shopping cart.
    await cartPage.removeItem();

    // Verify that no cart items remain.
    await expect(cartPage.getCartItem()).toHaveCount(0);

    // Verify that the cart badge is no longer displayed.
    await expect(inventoryPage.getCartBadge()).toHaveCount(0);
});

// TEST 8: Verify that a user can complete the checkout process.
test('Successfully complete checkout', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Log in using valid test credentials.
    await loginPage.login(
        credentials.validUsername,
        credentials.validPassword
    );

    // Add an item to the cart and open the shopping cart.
    await inventoryPage.addItemToCart();
    await inventoryPage.openCart();

    // Proceed to the checkout information page.
    await page.locator('#checkout').click();

    // Enter the customer's information required for checkout.
    await checkoutPage.enterCustomerInformation(
        'Mark',
        'QA Tester',
        '1000'
    );

    // Submit the customer information and proceed to order overview.
    await checkoutPage.continueCheckout();

    // Verify that the order overview page is displayed.
    await expect(page).toHaveURL(/checkout-step-two.html/);

    // Complete the order.
    await checkoutPage.finishCheckout();

    // Verify that the order confirmation message is displayed.
    await expect(checkoutPage.getConfirmationMessage())
        .toHaveText('Thank you for your order!');
});
