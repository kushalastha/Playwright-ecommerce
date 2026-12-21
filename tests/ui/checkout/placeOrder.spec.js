import fs from 'fs';
import { test, expect } from '../../../fixtures/pageFixtures';
import testData from '../../../test-data/users.json';

/**
 * Shared steps for the checkout scenarios. Each takes the fixtures object so the
 * individual tests stay readable and close to the site's documented test cases.
 */

/** Adds the first two products on the home page to the cart; returns their names. */
async function addProductsToCart({ homePage }) {
    const grid = homePage.products;
    const names = [await grid.getName(0), await grid.getName(1)];
    await grid.addToCart(0);
    await grid.cartModal.continueShopping();
    await grid.addToCart(1);
    await grid.cartModal.continueShopping();
    return names;
}

/** Completes the signup flow from the /login page through to "Logged in as". */
async function registerFromLoginPage({ signupLoginPage, signupPage, accountStatusPage, header }, user) {
    await signupLoginPage.expectSignupLoginHeadingVisible();
    await signupLoginPage.fillSignupForm(user.name, user.email);
    await signupPage.expectAccountInfoHeadingVisible();
    await signupPage.fillAccountDetails(user);
    await signupPage.createAccount();
    await accountStatusPage.expectAccountCreated();
    await accountStatusPage.clickContinue();
    await expect(header.loggedInAs(user.name)).toBeVisible();
}

/** From the checkout page: verify address + order, place order and pay. */
async function placeOrderAndPay({ checkoutPage, paymentPage }, user, productNames) {
    await checkoutPage.expectLoaded();
    await checkoutPage.expectDeliveryAddress(user);
    await checkoutPage.expectOrderContains(productNames);
    await checkoutPage.placeOrder(testData.orderComment);

    await paymentPage.expectLoaded();
    await paymentPage.fillCardDetails(testData.paymentCard);
    await paymentPage.payAndConfirm();
    await paymentPage.expectOrderPlaced();
}

async function deleteAccount({ header, accountStatusPage }) {
    await header.clickDeleteAccount();
    await accountStatusPage.expectAccountDeleted();
    await accountStatusPage.clickContinue();
}

test.describe('Place Order', () => {
    // End-to-end checkout flows touch ~10 pages; give them 3x the default timeout.
    test.slow();

    test.beforeEach(async ({ homePage }) => {
        await homePage.open();
        await homePage.expectLoaded();
    });

    test('TC14: registers while checking out', async ({ newUser: user, app: pages }) => {
        const { header, cartPage } = pages;
        const productNames = await addProductsToCart(pages);

        await header.clickCart();
        await cartPage.expectLoaded();
        await cartPage.proceedToCheckoutAsGuest();

        await registerFromLoginPage(pages, user);

        await header.clickCart();
        await cartPage.proceedToCheckout();
        await placeOrderAndPay(pages, user, productNames);

        await deleteAccount(pages);
    });

    test('TC15: registers before checking out', async ({ newUser: user, app: pages }) => {
        const { header, cartPage } = pages;

        await header.clickSignupLogin();
        await registerFromLoginPage(pages, user);

        await pages.homePage.open();
        const productNames = await addProductsToCart(pages);
        await header.clickCart();
        await cartPage.expectLoaded();
        await cartPage.proceedToCheckout();
        await placeOrderAndPay(pages, user, productNames);

        await deleteAccount(pages);
    });

    test('TC16: logs in before checking out', async ({ registeredUser: user, app: pages }) => {
        const { header, cartPage, signupLoginPage } = pages;

        await header.clickSignupLogin();
        await signupLoginPage.login(user.email, user.password);
        await expect(header.loggedInAs(user.name)).toBeVisible();

        const productNames = await addProductsToCart(pages);
        await header.clickCart();
        await cartPage.expectLoaded();
        await cartPage.proceedToCheckout();
        await placeOrderAndPay(pages, user, productNames);

        await deleteAccount(pages);
    });

    test('TC23: shows the registered address on the checkout page', async ({ newUser: user, app: pages }) => {
        const { header, cartPage, checkoutPage } = pages;

        await header.clickSignupLogin();
        await registerFromLoginPage(pages, user);

        await pages.homePage.open();
        await addProductsToCart(pages);
        await header.clickCart();
        await cartPage.expectLoaded();
        await cartPage.proceedToCheckout();

        await checkoutPage.expectLoaded();
        await checkoutPage.expectDeliveryAddress(user);
        await checkoutPage.expectBillingAddress(user);

        await deleteAccount(pages);
    });

    test('TC24: downloads the invoice after placing an order', async ({ newUser: user, app: pages }) => {
        const { header, cartPage, paymentPage } = pages;
        const productNames = await addProductsToCart(pages);

        await header.clickCart();
        await cartPage.expectLoaded();
        await cartPage.proceedToCheckoutAsGuest();
        await registerFromLoginPage(pages, user);

        await header.clickCart();
        await cartPage.proceedToCheckout();
        await placeOrderAndPay(pages, user, productNames);

        await test.step('Download and verify the invoice', async () => {
            const download = await paymentPage.downloadInvoice();
            expect(download.suggestedFilename()).toMatch(/invoice/i);
            const content = fs.readFileSync(await download.path(), 'utf-8');
            // The site's invoice is a fixed-format text file; it does not reliably include
            // the customer's name or real amount, so only its format is checked.
            expect(content).toMatch(/Your total purchase amount is \d+/);
        });

        await paymentPage.clickContinue();
        await deleteAccount(pages);
    });
});
