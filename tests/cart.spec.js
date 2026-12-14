const {test, expect} = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { CartPage } = require('../pages/CartPage');

test('Verify product names, quantities and prices in cart', async ({ page }) => {

    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');

    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();

    const cartPage = new CartPage(page);
    await cartPage.openCart();

    await expect(cartPage.productNames).toHaveText([
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light',
        'Sauce Labs Bolt T-Shirt'
    ]);

    await expect(cartPage.productQuantities).toHaveText([
        '1',
        '1',
        '1'
    ]);

    await expect(cartPage.productPrices).toHaveText([
        '$29.99',
        '$9.99',
        '$15.99'
    ]);
});