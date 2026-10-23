import { Browser, BrowserContext, Page, test , chromium, expect} from '@playwright/test';

let browser: Browser;
let context: BrowserContext;
let page: Page;


test.beforeAll(async () => {

    browser = await chromium.launch({ headless: false });
    context = await browser.newContext();
    page = await context.newPage();

    // Login
    await page.goto('https://eventhub.rahulshettyacademy.com/login');
    await page.getByPlaceholder('you@email.com').fill('Varunraina013@gmail.com');
    await page.getByPlaceholder('••••••').fill('Rahul@123456');
    await page.locator('#login-btn').click();
    await expect(page.locator('//span[text()="EventHub"]')).toBeVisible();
    console.log('Login Successful');
});

test('Book Event', async () => {

    await page.locator('//a[text()="View all →"]').click();
    await page.getByRole('combobox').first().selectOption('Concert');
    await page.getByText('Hollywood Monsoon Night — Los Angeles').click();
    await page.getByRole('button', { name: '+' }).click();
    await page.getByPlaceholder('Your full name').fill('Varun Kumar');
    await page.getByPlaceholder('you@email.com').fill('varunvimal613@gmail.com');
    await page.getByPlaceholder('+91 98765 43210').fill('9764632456');
    await page.getByText('Confirm Booking').click();
});

test('Another Event', async () => {

    await page.locator('#nav-home').click();
    await page.getByText('World Tech Summit').click();
    await page.getByRole('button', { name: '+' }).dblclick();
    await page.locator('(//button[@type="button"])[1]').click();
    await page.getByPlaceholder('Your full name').fill('Varun Vimal');
    await page.getByPlaceholder('you@email.com').fill('Varunvimal613@gmail.com');
    await page.getByPlaceholder('+91 98765 43210').fill('9636633616');
    await page.getByText('Confirm Booking').click();
});

test.afterAll(async () => {

    // Logout

    await page.locator('#nav-home').click();
    await page.locator('#logout-btn').click();
    await expect(page).toHaveURL('https://eventhub.rahulshettyacademy.com/login');
    await browser.close();
    console.log('Logout Successful');
});