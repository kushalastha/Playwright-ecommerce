import { test as base, expect } from '@playwright/test';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { HomePage } from '../pages/HomePage';
import { SignupLoginPage } from '../pages/SignupLoginPage';
import { SignupPage } from '../pages/SignupPage';
import { AccountStatusPage } from '../pages/AccountStatusPage';
import { ProductsPage } from '../pages/ProductsPage';
import { ProductDetailPage } from '../pages/ProductDetailPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { PaymentPage } from '../pages/PaymentPage';
import { ContactUsPage } from '../pages/ContactUsPage';
import { TestCasesPage } from '../pages/TestCasesPage';
import { ApiHelper } from '../utils/apiHelper';
import { generateUser } from '../utils/dataGenerator';

// The site serves Google ads (including full-screen "vignette" ads) that can cover
// elements and hijack clicks. Blocking them makes UI tests faster and far less flaky.
const AD_HOSTS = /(googlesyndication|googleadservices|doubleclick|adservice\.google|googletagservices|googletagmanager|google-analytics|fundingchoicesmessages)\./;

/**
 * Extends Playwright's `test` so specs can request page objects and test data directly:
 *   test('...', async ({ homePage, registeredUser }) => { ... })
 *
 * Always import `test` and `expect` from this file in specs.
 */
export const test = base.extend({
    context: async ({ context }, use) => {
        await context.route(AD_HOSTS, (route) => route.abort());
        await use(context);
    },

    // ---- Page objects ----
    header: async ({ page }, use) => { await use(new Header(page)); },
    footer: async ({ page }, use) => { await use(new Footer(page)); },
    homePage: async ({ page }, use) => { await use(new HomePage(page)); },
    signupLoginPage: async ({ page }, use) => { await use(new SignupLoginPage(page)); },
    signupPage: async ({ page }, use) => { await use(new SignupPage(page)); },
    accountStatusPage: async ({ page }, use) => { await use(new AccountStatusPage(page)); },
    productsPage: async ({ page }, use) => { await use(new ProductsPage(page)); },
    productDetailPage: async ({ page }, use) => { await use(new ProductDetailPage(page)); },
    cartPage: async ({ page }, use) => { await use(new CartPage(page)); },
    checkoutPage: async ({ page }, use) => { await use(new CheckoutPage(page)); },
    paymentPage: async ({ page }, use) => { await use(new PaymentPage(page)); },
    contactUsPage: async ({ page }, use) => { await use(new ContactUsPage(page)); },
    testCasesPage: async ({ page }, use) => { await use(new TestCasesPage(page)); },

    /** All page objects in one object, handy for multi-page flows/helpers: `app.cartPage`. */
    app: async ({ header, footer, homePage, signupLoginPage, signupPage, accountStatusPage, productsPage,
        productDetailPage, cartPage, checkoutPage, paymentPage, contactUsPage, testCasesPage }, use) => {
        await use({ header, footer, homePage, signupLoginPage, signupPage, accountStatusPage, productsPage,
            productDetailPage, cartPage, checkoutPage, paymentPage, contactUsPage, testCasesPage });
    },

    // ---- API & test data ----
    apiHelper: async ({ request }, use) => { await use(new ApiHelper(request)); },

    /**
     * A freshly generated user that does NOT exist yet (for tests that register through the UI).
     * Deleted after the test via the API in case the test failed before deleting it.
     */
    newUser: async ({ apiHelper }, use) => {
        const user = generateUser();
        await use(user);
        await apiHelper.deleteAccount(user.email, user.password);
    },

    /**
     * A user already registered through the API (fast setup for login/checkout tests).
     * Deleted after the test; harmless if the test already deleted it.
     */
    registeredUser: async ({ apiHelper }, use) => {
        const user = generateUser();
        const { body } = await apiHelper.createAccount(user);
        if (body.responseCode !== 201) {
            throw new Error(`Could not create test user via API: ${JSON.stringify(body)}`);
        }
        await use(user);
        await apiHelper.deleteAccount(user.email, user.password);
    },
});

export { expect };
