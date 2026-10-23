import { test, expect } from '@playwright/test';

test.beforeEach('Login to SauceDemo', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.locator('#login-button').click();

    await expect(page.locator('.app_logo')).toHaveText('Swag Labs');
});

test('View product and place order', async ({ page }) => {


    // Open product
    await page.locator('[data-test="item-1-title-link"]').click();

    // Verify product page
    await expect(page.locator('#back-to-products')).toBeVisible();

    // Add to cart
    await page.getByRole('button', { name: 'Add to cart' }).click();

    // Go to cart
    await page.locator('.shopping_cart_link').click();

    // Checkout
    await page.locator('#checkout').click();

    // Checkout information
    await expect(page.getByText('Checkout: Your Information')).toBeVisible();

    await page.getByPlaceholder('First Name').fill('Varun');
    await page.getByPlaceholder('Last Name').fill('K');
    await page.getByPlaceholder('Zip/Postal Code').fill('634107');

    await page.locator('#continue').click();

    // Overview page
    await expect(page.getByText('Checkout: Overview')).toBeVisible();

    // Finish Order
    await page.locator('#finish').click();

    // Success Message
    await expect(
        page.getByText('Thank you for your order!')
    ).toBeVisible();

    // Back to Products
    await page.locator('#back-to-products').click();

    // Verify Products Page
    await expect(page.locator('.app_logo')).toHaveText('Swag Labs');
});


test.afterEach('logout the page', async({page}) =>{

    // Open Burger Menu
    await page.locator('#react-burger-menu-btn').click();

    // Logout
    await page.locator('#logout_sidebar_link').click();

    // Verify Login Page
    await expect(page).toHaveURL('https://www.saucedemo.com/');

    await expect(
        page.getByPlaceholder('Username')
    ).toBeVisible();

    await expect(
        page.getByPlaceholder('Password')
    ).toBeVisible();

});