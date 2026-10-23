import {test , expect} from '@playwright/test'

test.beforeEach('login to the event ', async({page}) =>{

    await page.goto('https://eventhub.rahulshettyacademy.com/login')

    await page.getByPlaceholder('you@email.com').fill('Varunraina013@gmail.com');
    await page.getByPlaceholder('••••••').fill('Rahul@123456');
    await page.locator('//button[@id="login-btn"]').click();
 
    await expect(page.locator('//span[texst()="EventHub"]')).toBeVisible();

    // login done 
});

test('book two event', async({page}) =>{
    await page.locator('//a[text()="View all →"]').click();
    await page.waitForSelector('select');
    // const count = await page.getByRole('combobox').count();
    // console.log(count);
    await page.getByRole('combobox').first().selectOption('Concert');
    await page.getByText('Hollywood Monsoon Night — Los Angeles').click();
    await expect(page.getByText('About this event')).toBeVisible();
    await page.getByText('+').click();
    await page.getByPlaceholder('Your full name').fill('varun kumar');
    await page.getByPlaceholder('you@email.com').fill('varunvimal613@gmail.com');
    await page.getByPlaceholder('+91 98765 43210').fill('9764632456')
    await page.getByText('Confirm Booking').click()
    // await expect(page.getByText(/tickets.*reserved/i)).toBeVisible();
    await expect(page.locator('//p[text()="Your tickets are reserved."]')).toBeVisible();
    await page.getByText('View My Bookings').click();
    await expect(page.locator('//h1[text() ="My Bookings"]')).toBeVisible();
    await page.getByText('Clear all bookings').click()
    // await page.pause();
    await page.locator('#nav-events').click()

    await page.getByText('World Tech Summit').click();
    await expect(page).toHaveURL('https://eventhub.rahulshettyacademy.com/events/283')
    
    await page.locator('//button[text()="+"]').dblclick();
    await page.locator('(//button[@type="button"])[1]').click();
    await page.getByPlaceholder('Your full name').fill('varun vimal');
    await page.getByPlaceholder('you@email.com').fill('Varunvimal613@gmail.com');
    await page.getByPlaceholder('+91 98765 43210').fill('9636633616');
    await page.getByText('Confirm Booking').click();
    await expect(page.getByText('Your tickets are reserved.')).toBeVisible();
    await page.getByTestId('nav-bookings').click();
    await expect(page.getByText('View and manage all your ticket bookings')).toBeVisible();
    await page.getByText('Clear all bookings').click();
    await page.locator('#nav-home').click(); 


});

test.afterEach('logout from the webpage', async({page}) =>{

    await page.locator('#nav-home').click();
    await expect(page).toHaveURL('https://eventhub.rahulshettyacademy.com/');
    await page.locator('#logout-btn').click() 
    await expect(page).toHaveURL('https://eventhub.rahulshettyacademy.com/login')
    

});