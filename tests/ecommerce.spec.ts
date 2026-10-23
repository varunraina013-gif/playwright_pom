import {test , expect } from '@playwright/test';

test('ecommerce', async({page}) => {

  await page.goto('https://rahulshettyacademy.com/client/#/auth/login')

  await page.getByPlaceholder('email@example.com').fill('varunraina013@gmail.com')

  await page.getByPlaceholder('enter your passsword').fill('Rahul@123456')

  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/dashboard/);

  await expect(page.locator('(//h3[text() = "Automation"])')).toBeVisible()

});

