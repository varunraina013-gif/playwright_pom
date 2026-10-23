import test, {page, expect } from '@playwright/test'

test('Assertions demo', async({page}) => {


    await page.goto('https://kitchen.applitools.com/')


    // await page.pause()

    await expect(page.locator('text =The Kitchen')).toHaveCount(1)

    if (await page.$('text = the kitchen')){
        await page.locator('text = the kitchen ').click()

    }

    await expect (page.locator('text= the kitchen')).toBeVisible()
    await expect (page.locator('text = the kitchen')).toBeHidden()
    




    //  toHaveText(), toContainText() , toBeVisible() , toBeHidden() , toHaveURL() , toHaveTitle() , toBeChecked()
    // . toHaveValue() , toBeEnabled() / toBeDisabled() , toHaveCount()


})
test.only('hard assertion,soft assertion', async({page}) => {

    await (page.goto('https://rahulshettyacademy.com/seleniumPractise/#/'))

    await expect(page).toHaveTitle('Wrong Title');
    
    console.log('I will execute');

})
