import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * "Enter Account Information" page shown after submitting the New User Signup form (/signup).
 */
export class SignupPage extends BasePage {
    constructor(page) {
        super(page);
        this.accountInfoHeading = page.getByText('Enter Account Information');

        // Account information
        this.titleMr = page.getByRole('radio', { name: 'Mr.' });
        this.titleMrs = page.getByRole('radio', { name: 'Mrs.' });
        this.passwordInput = page.locator('input[data-qa="password"]');
        this.daysSelect = page.locator('[data-qa="days"]');
        this.monthsSelect = page.locator('[data-qa="months"]');
        this.yearsSelect = page.locator('[data-qa="years"]');
        this.newsletterCheckbox = page.getByRole('checkbox', { name: 'Sign up for our newsletter!' });
        this.offersCheckbox = page.getByRole('checkbox', { name: 'Receive special offers from our partners!' });

        // Address information
        this.firstNameInput = page.locator('input[data-qa="first_name"]');
        this.lastNameInput = page.locator('input[data-qa="last_name"]');
        this.companyInput = page.locator('input[data-qa="company"]');
        this.addressInput = page.locator('input[data-qa="address"]');
        this.address2Input = page.locator('input[data-qa="address2"]');
        this.countrySelect = page.locator('[data-qa="country"]');
        this.stateInput = page.locator('input[data-qa="state"]');
        this.cityInput = page.locator('input[data-qa="city"]');
        this.zipcodeInput = page.locator('input[data-qa="zipcode"]');
        this.mobileNumberInput = page.locator('input[data-qa="mobile_number"]');

        this.createAccountButton = page.getByRole('button', { name: 'Create Account' });
    }

    async expectAccountInfoHeadingVisible() {
        await expect(this.accountInfoHeading).toBeVisible();
    }

    /**
     * Fills the account + address sections.
     * @param {import('../utils/dataGenerator').User} user
     */
    async fillAccountDetails(user) {
        await (user.title === 'Mrs' ? this.titleMrs : this.titleMr).check();
        await this.passwordInput.fill(user.password);
        await this.daysSelect.selectOption({ label: user.birthDay });
        await this.monthsSelect.selectOption({ label: user.birthMonth });
        await this.yearsSelect.selectOption({ label: user.birthYear });

        if (user.newsletter) await this.newsletterCheckbox.check();
        if (user.specialOffers) await this.offersCheckbox.check();

        await this.firstNameInput.fill(user.firstName);
        await this.lastNameInput.fill(user.lastName);
        await this.companyInput.fill(user.company);
        await this.addressInput.fill(user.address);
        await this.address2Input.fill(user.address2);
        await this.countrySelect.selectOption({ label: user.country });
        await this.stateInput.fill(user.state);
        await this.cityInput.fill(user.city);
        await this.zipcodeInput.fill(user.zipcode);
        await this.mobileNumberInput.fill(user.mobileNumber);
    }

    async createAccount() {
        await this.createAccountButton.click();
    }
}
