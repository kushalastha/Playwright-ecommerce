import { expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { ROUTES } from '../utils/constants';

/** /test_cases */
export class TestCasesPage extends BasePage {
    constructor(page) {
        super(page);
        this.heading = page.locator('h2.title', { hasText: 'Test Cases' });
    }

    async open() {
        await this.navigateTo(ROUTES.testCases);
    }

    async expectLoaded() {
        await expect(this.page).toHaveURL(/\/test_cases/);
        await expect(this.heading).toBeVisible();
    }
}
