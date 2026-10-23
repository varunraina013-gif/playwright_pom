import {test, expect} from '@playwright/test'

test ('demo test', async({page}) => {

    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/')

    await expect(page).toHaveTitle('GreenKart - veg and fruits kart')

    await page.getByText('+').nth(12).click()

    await page.getByText('ADD TO CART').nth(12).click()

    await page.getByAltText('Cart').click()

    await page.getByText('PROCEED TO CHECKOUT').click()

    await page.getByText('Place Order').click()

    await page.getByRole('combobox').selectOption('India')

    await page.getByRole('checkbox').click()

    await page.getByText('Proceed').click()
    
    
})