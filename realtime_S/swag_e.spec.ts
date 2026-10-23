import {test, expect} from '@playwright/test';

test.beforeEach('login to the webpage', async({page}) => {

    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.locator('#login-button').click();
    
})

test('select a product', async({page}) => {

    await page.getByText('Sauce Labs Onesie').click();
    await expect(page.locator('//div[text()="$"]')).toBeVisible();
    await page.getByText('Add to cart').click();
    
    await page.locator('#back-to-products').click();
    await page.locator('//div[text()="Sauce Labs Bolt T-Shirt"]').click();
    await expect(page.locator('//div[@class="inventory_details_price"]')).toBeVisible();
    await page.locator('//button[text()="Add to cart"]').click();
    await page.locator('//a[@class="shopping_cart_link"]').click();
    await page.locator('//button[text()="Checkout"]').click();
    await expect(page.locator('//span[text()="Checkout: Your Information"]')).toBeVisible();
    await page.getByPlaceholder('First Name').fill('varun');
    await page.getByPlaceholder('Last Name').fill('vimal');
    await page.getByPlaceholder('Zip/Postal Code').fill('564439');
    await page.locator('#continue').click();
    await expect(page.getByText('Checkout: Overview')).toBeVisible();
    await page.locator('#finish').click();
    await expect(page.getByText('Thank you for your order!')).toBeVisible();
    await page.locator('#back-to-products').click();

})

test.afterEach('logout from the page',async({page}) => {
    await page.getByText('Open Menu').click();
    await page.locator('#logout_sidebar_link').click();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
})