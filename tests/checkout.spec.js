const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test.describe('Checkout form validation', () => {
       
        let loginPage;

        test.beforeEach(async ({ page }) => {
                loginPage = new LoginPage(page);

                await loginPage.navigate();
                await loginPage.login('standard_user','secret_sauce');

                await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
                await page.locator('[data-test="shopping-cart-link"]').click();
                await page.locator('[data-test="checkout"]').click();
        });
        
        test('TC1 - Verify blank fields checkout', async ({ page }) => {

                await page.locator('[data-test="continue"]').click();

                await expect(page.locator('[data-test="error"]')).toHaveText('Error: First Name is required');
        });


        test('TC2 - Missing last name', async ({ page }) => {

                await page.locator('[data-test="firstName"]').fill('Mathew');
                await page.locator('[data-test="continue"]').click();

                await expect(page.locator('[data-test="error"]')).toHaveText('Error: Last Name is required');

        });

        test('Missing Postal Code', async ({ page }) => {

                await page.locator('[data-test="firstName"]').fill('Jordan');
                await page.locator('[data-test="lastName"]').fill('Anderson');
                await page.locator('[data-test="continue"]').click();

                await expect(page.locator('[data-test="error"]')).toHaveText('Error: Postal Code is required');
        });


        test('Successful Checkout', async ({ page }) => {

                await page.locator('[data-test="firstName"]').fill('Collin');
                await page.locator('[data-test="lastName"]').fill('Mcreae');
                await page.locator('[data-test="postalCode"]').fill('6423');
                await page.locator('[data-test="continue"]').click();

                await expect(page).toHaveURL(/checkout-step-two/);

                await page.locator('[data-test="finish"]').click();

                await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');

                await page.close();

        });

});