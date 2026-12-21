import { expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { UI_MESSAGES } from '../utils/constants';

/** /payment and the /payment_done confirmation that follows it. */
export class PaymentPage extends BasePage {
    constructor(page) {
        super(page);
        this.paymentHeading = page.getByRole('heading', { name: 'Payment' });
        this.nameOnCardInput = page.locator('input[data-qa="name-on-card"]');
        this.cardNumberInput = page.locator('input[data-qa="card-number"]');
        this.cvcInput = page.locator('input[data-qa="cvc"]');
        this.expiryMonthInput = page.locator('input[data-qa="expiry-month"]');
        this.expiryYearInput = page.locator('input[data-qa="expiry-year"]');
        this.payButton = page.locator('button[data-qa="pay-button"]');

        // Confirmation page
        this.orderPlacedHeading = page.locator('[data-qa="order-placed"]');
        this.orderConfirmedText = page.getByText(UI_MESSAGES.orderConfirmed);
        this.downloadInvoiceLink = page.getByRole('link', { name: 'Download Invoice' });
        this.continueButton = page.locator('[data-qa="continue-button"]');
    }

    async expectLoaded() {
        await expect(this.page).toHaveURL(/\/payment$/);
        await expect(this.paymentHeading).toBeVisible();
    }

    /** @param {{ nameOnCard: string, cardNumber: string, cvc: string, expiryMonth: string, expiryYear: string }} card */
    async fillCardDetails(card) {
        await this.nameOnCardInput.fill(card.nameOnCard);
        await this.cardNumberInput.fill(card.cardNumber);
        await this.cvcInput.fill(card.cvc);
        await this.expiryMonthInput.fill(card.expiryMonth);
        await this.expiryYearInput.fill(card.expiryYear);
    }

    async payAndConfirm() {
        await this.payButton.click();
    }

    /**
     * The site flashes "Your order has been placed successfully!" for a split second before
     * redirecting, which is too short to assert reliably; the confirmation page is checked instead.
     */
    async expectOrderPlaced() {
        await expect(this.page).toHaveURL(/\/payment_done\//);
        await expect(this.orderPlacedHeading).toHaveText('Order Placed!');
        await expect(this.orderConfirmedText).toBeVisible();
    }

    /** @returns {Promise<import('@playwright/test').Download>} */
    async downloadInvoice() {
        const downloadPromise = this.page.waitForEvent('download');
        await this.downloadInvoiceLink.click();
        return downloadPromise;
    }

    async clickContinue() {
        await this.continueButton.click();
    }
}
