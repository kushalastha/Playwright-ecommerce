import { expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { ROUTES, UI_MESSAGES } from '../utils/constants';

/** /login — contains both the "Login to your account" and "New User Signup!" forms. */
export class SignupLoginPage extends BasePage {
    constructor(page) {
        super(page);
        // Login form
        this.loginHeading = page.getByRole('heading', { name: 'Login to your account' });
        this.loginEmailInput = page.locator('input[data-qa="login-email"]');
        this.loginPasswordInput = page.locator('input[data-qa="login-password"]');
        this.loginButton = page.locator('button[data-qa="login-button"]');
        this.loginError = page.getByText(UI_MESSAGES.loginError);

        // Signup form
        this.signupLoginHeading = page.getByRole('heading', { name: 'New User Signup!' });
        this.nameInput = page.locator('input[data-qa="signup-name"]');
        this.emailInput = page.locator('input[data-qa="signup-email"]');
        this.signupButton = page.locator('button[data-qa="signup-button"]');
        this.signupError = page.getByText(UI_MESSAGES.emailAlreadyExists);
        this.accountInfoHeading = page.getByText('Enter Account Information');
    }

    async open() {
        await this.navigateTo(ROUTES.login);
    }

    // ---- Login ----
    async login(email, password) {
        await this.loginEmailInput.fill(email);
        await this.loginPasswordInput.fill(password);
        await this.loginButton.click();
    }

    async expectLoginHeadingVisible() {
        await expect(this.loginHeading).toBeVisible();
    }

    async expectLoginError() {
        await expect(this.loginError).toBeVisible();
    }

    // ---- Signup ----
    async fillSignupForm(name, email) {
        await this.nameInput.fill(name);
        await this.emailInput.fill(email);
        await this.signupButton.click();
    }

    // Web-first assertions: these retry until the element appears (or the timeout hits),
    // unlike locator.isVisible() which checks only once and can be flaky.
    async expectSignupLoginHeadingVisible() {
        await expect(this.signupLoginHeading).toBeVisible();
    }

    async expectAccountInfoHeadingVisible() {
        await expect(this.accountInfoHeading).toBeVisible();
    }

    async expectEmailAlreadyExistsError() {
        await expect(this.signupError).toBeVisible();
    }
}
