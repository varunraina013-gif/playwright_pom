import {expect , test} from '@playwright/test'

test('just practise', async({page}) => {

    await page.goto('https://practicetestautomation.com/practice-test-login/')
    await page.locator('#username').fill('student');
    await page.locator('#password').fill('Password123 ');
    await page.getByRole('button', { name: 'Submit' }).click();
    await expect(page).toHaveURL('https://practicetestautomation.com/practice-test-login/')

})

test('negative scenerio', async({page}) => {

    await page.goto('https://practicetestautomation.com/practice-test-login/')
    await page.locator('#username').fill('incorrectUser ');
    await page.locator('#password').fill('Password123  ');
    await page.getByRole('button', { name: 'Submit' }).click();
    await expect(page).toHaveURL('https://practicetestautomation.com/practice-test-login/'); 
    await expect(page.locator('#error')).toHaveText('Your username is invalid!');

})