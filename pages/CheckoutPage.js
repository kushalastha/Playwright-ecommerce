import { expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { ROUTES } from '../utils/constants';

/** /checkout — address details, order review and comment. */
export class CheckoutPage extends BasePage {
    constructor(page) {
        super(page);
        this.addressDetailsHeading = page.getByRole('heading', { name: 'Address Details' });
        this.reviewOrderHeading = page.getByRole('heading', { name: 'Review Your Order' });
        this.deliveryAddress = page.locator('#address_delivery');
        this.billingAddress = page.locator('#address_invoice');
        this.orderRows = page.locator('#cart_info tbody tr[id^="product-"]');
        this.commentInput = page.locator('textarea[name="message"]');
        this.placeOrderButton = page.getByRole('link', { name: 'Place Order' });
    }

    async open() {
        await this.navigateTo(ROUTES.checkout);
    }

    async expectLoaded() {
        await expect(this.page).toHaveURL(/\/checkout/);
        await expect(this.addressDetailsHeading).toBeVisible();
        await expect(this.reviewOrderHeading).toBeVisible();
    }

    /** Checks the given address block matches the details the user registered with. */
    async expectAddressMatches(addressBlock, user) {
        await expect(addressBlock.locator('.address_firstname')).toHaveText(`${user.title}. ${user.firstName} ${user.lastName}`);
        await expect(addressBlock.locator('.address_address1')).toHaveText([user.company, user.address, user.address2]);
        await expect(addressBlock.locator('.address_city')).toHaveText(`${user.city} ${user.state} ${user.zipcode}`);
        await expect(addressBlock.locator('.address_country_name')).toHaveText(user.country);
        await expect(addressBlock.locator('.address_phone')).toHaveText(user.mobileNumber);
    }

    async expectDeliveryAddress(user) {
        await this.expectAddressMatches(this.deliveryAddress, user);
    }

    async expectBillingAddress(user) {
        await this.expectAddressMatches(this.billingAddress, user);
    }

    async expectOrderContains(productNames) {
        await expect(this.orderRows).toHaveCount(productNames.length);
        for (const name of productNames) {
            await expect(this.orderRows.getByRole('link', { name, exact: true })).toBeVisible();
        }
    }

    async placeOrder(comment) {
        await this.commentInput.fill(comment);
        await this.placeOrderButton.click();
    }
}
