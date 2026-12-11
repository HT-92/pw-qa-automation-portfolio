const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test.describe('Product functionality', () => {

    let loginPage;

    test.beforeEach(async ({page}) => {
        loginPage = new LoginPage(page);

        await loginPage.navigate();
        await loginPage.login('standard_user', 'secret_sauce');
    });

    test('Verify products are visible', async ({ page }) => {
        await expect(page.locator('.inventory_list')).toBeVisible();

        const products = page.locator('.inventory_item');

        await expect(products).not.toHaveCount(0);
    });

    test('Verify proudcts can be sorted by price', async ({ page }) => {

        await page.locator('.product_sort_container').selectOption('lohi');

        const prices = await page.locator('.inventory_item_price').allTextContents();

        const numericPrices = prices.map(price => Number(price.replace('$', '')));

        const sortedPrices = [...numericPrices].sort((a, b) => a - b);
    });

    test('Verify product can be added to cart', async ({ page }) => {

        const firstProduct = page.locator('.inventory_item').first();

        await firstProduct.getByRole('button', {
            name: 'Add to cart'
        }).click();

        await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
    });

    test('Verify product can be removed from cart', async ({ page }) => {

        const firstProduct = page.locator('.inventory_item').first();

        await firstProduct.getByRole('button', {
            name: 'Add to cart'
        }).click();

        await page.locator('.shopping_cart_link').click();

        await expect(page.locator('.cart_item')).toHaveCount(1);

        await page.getByRole('button', {
            name: 'Remove'
        }).click();

        await expect(page.locator('.cart_item')).toHaveCount(0);
    });

});