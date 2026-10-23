import { test, expect } from '@playwright/test'

test('login to orange ERM', async ({ page }) => {

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.locator('//button[text()=" Login "]').click();
    await expect(page.locator('//h6[text()="Dashboard"]')).toBeVisible();

    await page.locator('//i[@class="oxd-icon bi-chevron-left"]').click();
    await page.locator('//a[@href="/web/index.php/pim/viewPimModule"]').click();
    await page.locator('(//a[@href="#"])[2]').click()

    await page.getByPlaceholder('First Name').fill('varun');
    await page.getByPlaceholder('Middle Name').fill('kumar');
    await page.getByPlaceholder('Last Name').fill('k');
    await page.locator('(//input[@class="oxd-input oxd-input--active"])[2]').fill('0613');
    await page.locator('//button[@type="submit"]').click();

    // employee search

    await expect(page.locator('//a[text()="Employee List"]')).toBeVisible();
    
    await page.getByText('-- Select --').first().click();
    await page.getByText('Indian').click();
    

    
    
    await page.locator('div').filter({ hasText: /^-- Select --$/ }).nth(2).click();
    
    await page.getByRole('option', { name: 'Married' }).click();

    await page.locator('(//button[@type="submit"])[1]').click();
    await page.pause();
    

    await page.getByText('Dashboard').click()

    await expect(page.locator('//h6[text()="Dashboard"]')).toBeVisible();

    await page.getByRole('listitem').filter({ hasText: 'manda user' }).locator('i').click()

    await page.getByRole('menuitem', { name: 'Logout' }).click()


});