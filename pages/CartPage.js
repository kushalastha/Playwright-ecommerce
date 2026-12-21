import { expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { ROUTES, parsePrice } from '../utils/constants';

/** /view_cart */
export class CartPage extends BasePage {
    constructor(page) {
        super(page);
        this.breadcrumb = page.locator('.breadcrumb .active');
        this.rows = page.locator('#cart_info_table tbody tr[id^="product-"]');
        this.productNames = this.rows.locator('.cart_description h4 a');
        this.emptyCartMessage = page.locator('#empty_cart');
        this.proceedToCheckoutButton = page.getByText('Proceed To Checkout');

        // Shown when a guest clicks "Proceed To Checkout"
        this.checkoutModal = page.locator('#checkoutModal');
        this.registerLoginLink = this.checkoutModal.getByRole('link', { name: 'Register / Login' });
    }

    async open() {
        await this.navigateTo(ROUTES.cart);
    }

    async expectLoaded() {
        await expect(this.page).toHaveURL(/\/view_cart/);
        await expect(this.breadcrumb).toHaveText('Shopping Cart');
    }

    row(productName) {
        return this.rows.filter({ has: this.page.getByRole('link', { name: productName, exact: true }) });
    }

    /** @returns {Promise<{ price: number, quantity: number, total: number }>} */
    async getRowDetails(productName) {
        const row = this.row(productName);
        await expect(row).toHaveCount(1);
        return {
            price: parsePrice(await row.locator('.cart_price').innerText()),
            quantity: Number((await row.locator('.cart_quantity').innerText()).trim()),
            total: parsePrice(await row.locator('.cart_total_price').innerText()),
        };
    }

    async getProductNames() {
        return (await this.productNames.allInnerTexts()).map((name) => name.trim());
    }

    /** Asserts exactly these products are in the cart (order-independent). */
    async expectProducts(names) {
        await expect(this.rows).toHaveCount(names.length);
        expect((await this.getProductNames()).sort()).toEqual([...names].sort());
    }

    async removeProduct(productName) {
        await this.row(productName).locator('.cart_quantity_delete').click();
        await expect(this.row(productName)).toHaveCount(0);
    }

    async expectEmpty() {
        await expect(this.emptyCartMessage).toBeVisible();
    }

    async proceedToCheckout() {
        await this.proceedToCheckoutButton.click();
    }

    /** Guest checkout: proceed, then follow the dialog's "Register / Login" link. */
    async proceedToCheckoutAsGuest() {
        await this.proceedToCheckout();
        await this.registerLoginLink.click();
    }
}
