import {test , expect} from '@playwright/test'


test('assertions practise', async({page}) => {

    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/')

    
    await expect(page).toHaveTitle('GreenKart - veg and fruits kart');

    await expect(page.locator('.brand')).toHaveText('GREENKART');

    await expect(page.locator('.brand')).toContainText('GREENKART');

    await expect(page).toHaveURL('https://rahulshettyacademy.com/seleniumPractise/#/');

})

test.only('Soft Assertion', async ({ page }) => {

    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    await expect.soft(page).toHaveTitle('GreenKart - veg and fruits kart');
    console.log('i will show the next line this is wat called soft assertion');

});

