class CartPage {
    constructor(page) {
        this.page = page;

        this.cartIcon = page.locator('.shopping_cart_link');
        this.cartItem = page.locator('.cart_item');
        this.productNames = page.locator('.inventory_item_name');
        this.productQuantities = page.locator('.cart_quantity');
        this.productPrices = page.locator('.inventory_item_price');
    }

    async openCart() {
        await this.cartIcon.click();
    }

    async getProductNames() {
        return await this.productNames.allTextContents();
    }

    async getProductQuantities() {
        return await this.productQuantities.allTextContents();
    }

    async getProductPrices() {
        return await this.productPrices.allTextContents();
    }
}

module.exports = { CartPage };