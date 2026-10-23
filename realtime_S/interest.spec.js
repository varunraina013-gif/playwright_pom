import {test, expect} from '@playwright/test'

test('bring the interest', async({page}) =>{



    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/')

    await page.getByText('+').nth(5).click()
    await page.getByText('ADD TO CART').nth(5).click()
    await page.getByText('+').nth(15).click()
    await page.getByText('ADD TO CART').nth(15).click()
    await page.getByText('+').nth(16).click()
    await page.getByText('ADD TO CART').nth(16).click()
    await page.getByText('+').nth(18).click()
    await page.getByText('ADD TO CART').nth(18).click()

    // await page.getByRole('button',{name:'cart'}).click()
    // await page.getByRole('button', { name: 'Cart' }).click()

    await page.locator('//img[@alt="Cart"]').click()

    

    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click()

    await page.getByText('Place Order').click()

    // await page.pause()

    await page.locator('//select[@style="width: 200px;"]').click()

    await page.getByRole('combobox').selectOption('India');
    await page.getByRole('checkbox').check();
    await page.getByRole('button', { name: 'Proceed' }).click();

})


