import { expect } from '@playwright/test';
import { UI_MESSAGES } from '../utils/constants';

/** Page footer with the newsletter subscription form, plus the floating "scroll up" arrow. */
export class Footer {
    constructor(page) {
        this.page = page;
        this.root = page.locator('#footer');
        this.subscriptionHeading = this.root.getByRole('heading', { name: 'Subscription' });
        this.emailInput = this.root.locator('#susbscribe_email'); // (sic) id is misspelled on the site
        this.subscribeButton = this.root.locator('#subscribe');
        this.successMessage = page.locator('#success-subscribe');
        this.scrollUpButton = page.locator('#scrollUp');
    }

    async scrollToFooter() {
        await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        await expect(this.subscriptionHeading).toBeInViewport();
    }

    async subscribe(email) {
        await this.emailInput.fill(email);
        await this.subscribeButton.click();
    }

    async expectSubscriptionHeadingVisible() {
        await expect(this.subscriptionHeading).toBeVisible();
    }

    async expectSubscribed() {
        await expect(this.successMessage).toHaveText(UI_MESSAGES.subscribed);
    }

    async clickScrollUp() {
        await this.scrollUpButton.click();
    }
}
