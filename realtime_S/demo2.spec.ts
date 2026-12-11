import {test, expect} from '@playwright/test'

test('login to the webpage saucedemo', async({page}) =>{

    await page.goto('https://www.saucedemo.com/');

    await page.pause();

    await page.getByPlaceholder('Username').fill('standard_user');

    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.locator('//input[@id="login-button"]').click();

    await expect(page.locator('(//div[text() ="Swag Labs"])')).toBeVisible();

    await page.locator('//div[text()= "Sauce Labs Bolt T-Shirt"]').click();

    await expect(page.locator('(//button[@id="back-to-products"])')).toBeVisible();

    await page.getByText('Add to cart').click();

    await page.locator('(//span[@class="shopping_cart_badge"])').click();

    await page.locator('(//button[@id="checkout"])').click();

    await expect(page.locator('(//span[@class="title"])')).toBeVisible();

    await page.getByPlaceholder('First Name').fill('varun');

    await page.getByPlaceholder('Last Name').fill('K');

    await page.getByPlaceholder('Zip/Postal Code').fill('634107');

    await page.locator('(//input[@id="continue"])').click();

    await expect(page.getByText('Checkout: Overview')).toBeVisible();

    await page.locator('(//button[@id="finish"])').click();

    await expect(page.getByText('Thank you for your order!')).toBeVisible();

    await page.locator('(//button[@id="back-to-products"])').click()

    await page.locator('(//button[text()="Open Menu"])').click();

    await page.locator('((//a[@class="bm-item menu-item"])[4])').click();

    await expect(page.locator('(//div[text()="Swag Labs"])')).toBeVisible();

})


Varun