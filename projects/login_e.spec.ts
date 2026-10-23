import{test, expect} from'@playwright/test'

test.beforeEach('login to website', async({page}) => {
test.slow()

    await page.goto('https://automationexercise.com/login')
    await page.locator('(//input[@placeholder="Email Address"])[1]').fill('Varunraina13@gmail.com')
    await page.getByPlaceholder('Password').fill('New@employee13')
    await page.getByRole('button',({name: 'Login'})).click()
    await expect(page.locator('//img[@alt="Website for automation practice"]')).toBeVisible();

})

test('book a  product ', async({page}) => {

    await page.locator('//a[@href="/product_details/2"]').click()
    await page.locator('#quantity').click();
    await page.locator('//button[@type="button"]').click()
    await page.getByText('Continue Shopping').click()
    await page.locator('(//a[@href="/view_cart"])[1]').click()

    await expect(page).toHaveURL('https://automationexercise.com/view_cart')
    await page.locator('//a[text()="Proceed To Checkout"]').click()
    await expect(page.getByText('Review Your Order')).toBeVisible();
    await page.getByText('Place Order').click();
    // await page.pause()
    await page.locator('input[name="name_on_card"]').fill('varun');
    await page.locator('input[name="card_number"]').fill('123456788765');
    await page.getByRole('textbox', { name: 'ex.' }).fill('123');
    await page.getByRole('textbox', { name: 'MM' }).fill('12');
    await page.getByRole('textbox', { name: 'YYYY' }).fill('2026');
    await page.getByRole('button', { name: 'Pay and Confirm Order' }).click();
    await expect(page.getByText('Congratulations! Your order has been confirmed!')).toBeVisible()
    await page.locator('//a[text()="Continue"]').click()
    await page.pause()

})


