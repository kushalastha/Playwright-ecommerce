/** Top navigation bar, present on every page. */
export class Header {
    constructor(page) {
        this.page = page;
        const nav = page.locator('.shop-menu .navbar-nav');
        this.homeLink = nav.locator('a[href="/"]');
        this.productsLink = nav.locator('a[href="/products"]');
        this.cartLink = nav.locator('a[href="/view_cart"]');
        this.signupLoginLink = nav.locator('a[href="/login"]');
        this.testCasesLink = nav.locator('a[href="/test_cases"]');
        this.apiTestingLink = nav.locator('a[href="/api_list"]');
        this.contactUsLink = nav.locator('a[href="/contact_us"]');
        this.deleteAccountLink = nav.getByRole('link', { name: 'Delete Account' });
        this.logoutLink = nav.getByRole('link', { name: 'Logout' });
    }

    async clickHome() { await this.homeLink.click(); }
    async clickProducts() { await this.productsLink.click(); }
    async clickCart() { await this.cartLink.click(); }
    async clickSignupLogin() { await this.signupLoginLink.click(); }
    async clickTestCases() { await this.testCasesLink.click(); }
    async clickContactUs() { await this.contactUsLink.click(); }
    async clickDeleteAccount() { await this.deleteAccountLink.click(); }
    async clickLogout() { await this.logoutLink.click(); }

    loggedInAs(username) {
        return this.page.getByText(`Logged in as ${username}`);
    }
}
