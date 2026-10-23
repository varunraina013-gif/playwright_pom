import {test, expect} from '@playwright/test'

test.skip('annotation', async({page}) => {


    console.log('skip the test') 

});


test.fail('just anno',async({page}) => {

    await page.goto('https://www.google.com/');
    console.log('order to fail even if it is correct')
})

test.fixme('need to be fixed', async({page}) => {

    await page.goto('https://www.google.com/')
    await page.locator('#ti6dpd').fill('cricbuzz')
  

});


test('Book Event', async ({ page }) => {
test.slow();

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
    
});

test.only('tesing the app @smoke', async({page}) => {

    test.slow();

    await page.goto('https://www.youtube.com/')
    await page.getByPlaceholder('Search').fill('jailer2')
    await page.keyboard.press('Enter');
    
    // npx playwright test --grep "@smoke"
    //npx playwright test --grep-invert "@smoke" = expect smoke
    //npx playwright test tests/annotation.spec.ts --grep "@smoke"

})

