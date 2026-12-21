import { expect } from '@playwright/test';

/** "Added!" dialog shown after adding a product to the cart. */
export class CartModal {
    constructor(page) {
        this.root = page.locator('#cartModal');
        this.message = this.root.getByText('Your product has been added to cart.');
        this.continueShoppingButton = this.root.getByRole('button', { name: 'Continue Shopping' });
        this.viewCartLink = this.root.getByRole('link', { name: 'View Cart' });
    }

    async expectVisible() {
        await expect(this.message).toBeVisible();
    }

    async continueShopping() {
        await this.continueShoppingButton.click();
        await expect(this.root).toBeHidden();
    }

    async viewCart() {
        await this.viewCartLink.click();
    }
}
