import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * Confirmation screens shown after creating (/account_created) or deleting (/delete_account) an account.
 */
export class AccountStatusPage extends BasePage {
    constructor(page) {
        super(page);
        this.accountCreatedHeading = page.locator('[data-qa="account-created"]');
        this.accountDeletedHeading = page.locator('[data-qa="account-deleted"]');
        this.continueButton = page.locator('[data-qa="continue-button"]');
    }

    async expectAccountCreated() {
        await expect(this.accountCreatedHeading).toHaveText('Account Created!');
    }

    async expectAccountDeleted() {
        await expect(this.accountDeletedHeading).toHaveText('Account Deleted!');
    }

    async clickContinue() {
        await this.continueButton.click();
    }
}
