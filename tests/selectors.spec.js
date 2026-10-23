import{test, expect} from '@playwright/test';

test('my 1st test on locators', async({page})=> {

    await page.goto('https://www.saucedemo.com/')

    // await page.pause()

    await page.click('id=user-name')
    await page.locator('id=user-name').fill('standard_user')
    await page.click('id=password')
    await page.locator('id=password').fill('secret_sauce')
    await page.locator('id=login-button').click()
    // await page.pause()

    

    await page.locator('[data-test="item-4-title-link"]').click()

    await page.locator('[id="add-to-cart"]').click()

    // await page.pause()

    await page.locator('[name="back-to-products"]').click()

    await page.pause()

    await page.locator('text = Test.allTheThings() T-Shirt (Red)').click()

    await page.locator('[id="add-to-cart"]').click()

    await page.locator('xpath=//button[@id="back-to-products"]').click()

    await page.locator('[data-test="shopping-cart-link"]').click()

    await page.locator('//button[text() = "Checkout"]').click()


});
