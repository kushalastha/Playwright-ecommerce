import { expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { ROUTES, UI_MESSAGES } from '../utils/constants';

/** /contact_us */
export class ContactUsPage extends BasePage {
    constructor(page) {
        super(page);
        this.getInTouchHeading = page.getByRole('heading', { name: 'Get In Touch' });
        this.nameInput = page.locator('input[data-qa="name"]');
        this.emailInput = page.locator('input[data-qa="email"]');
        this.subjectInput = page.locator('input[data-qa="subject"]');
        this.messageInput = page.locator('textarea[data-qa="message"]');
        this.fileInput = page.locator('input[name="upload_file"]');
        this.submitButton = page.locator('input[data-qa="submit-button"]');
        this.successMessage = page.locator('.contact-form .status.alert-success');
        this.homeButton = page.locator('#form-section a.btn-success');
    }

    async open() {
        await this.navigateTo(ROUTES.contactUs);
    }

    async expectLoaded() {
        await expect(this.getInTouchHeading).toBeVisible();
    }

    /**
     * @param {{ name: string, email: string, subject: string, message: string }} details
     * @param {string} [filePath] Optional attachment.
     */
    async fillForm(details, filePath) {
        await this.nameInput.fill(details.name);
        await this.emailInput.fill(details.email);
        await this.subjectInput.fill(details.subject);
        await this.messageInput.fill(details.message);
        if (filePath) await this.fileInput.setInputFiles(filePath);
    }

    /** Submits the form and accepts the browser's "Press OK to proceed!" confirm dialog. */
    async submit() {
        this.page.once('dialog', (dialog) => dialog.accept());
        await this.submitButton.click();
    }

    async expectSubmitted() {
        await expect(this.successMessage).toHaveText(UI_MESSAGES.contactSuccess);
    }

    async clickHome() {
        await this.homeButton.click();
    }
}
