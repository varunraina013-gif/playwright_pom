import{test, expect} from '@playwright/test'

test('login page ', async({page}) =>{

    
    await page.goto('https://practicetestautomation.com/practice-test-login/')

    // await page.locator('[name="username"]').click()
    await page.locator('[name="username"]').fill('student')
    // await page.locator('[name="password"]').click()
    await page.locator('[name="password"]').fill('Password123')

    // await page.waitForSelector('text=sign in',{timeout:5000})


    await page.locator('//button[text()="Submit"]').click()


    await expect(page.getByText('Congratulations student. You successfully logged in!')).toBeVisible();

})


test.only('the 2nd website', async({page}) =>{


    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/')

 
    // await page.locator('[class="increment"]').click()
    // await page.locator('[class="increment"]').click()
    // await page.locator('text= ADD TO CART').click()
    // await page.pause()

    await page.getByRole('link', { name: '+' }).nth(5).click()
    await page.getByRole('link', { name: '+' }).nth(5).click()
    await page.getByRole('button', { name: 'ADD TO CART' }).nth(5).click()
    
   
    
    
});