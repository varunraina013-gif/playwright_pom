const {test,expect} = require('@playwright/test')  // required is used to load the models in seperate files 

test ('my first test', async ({page}) => {

    await page.goto('https://www.4google.com')

    await expect(page).toHaveTitle('Google') 

})


  