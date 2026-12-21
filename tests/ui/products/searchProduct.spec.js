import { test, expect } from '../../../fixtures/pageFixtures';
import productData from '../../../test-data/products.json';

const SEARCH_TERM = productData.searchTerm;

test.describe('Search Product', () => {
    test.beforeEach(async ({ homePage, header, productsPage }) => {
        await homePage.open();
        await homePage.expectLoaded();
        await header.clickProducts();
        await productsPage.expectAllProductsPage();
        await productsPage.search(SEARCH_TERM);
        await productsPage.expectSearchedProductsPage();
    });

    test('TC9: shows only products related to the search', async ({ productsPage }) => {
        const names = await productsPage.products.getNames();

        expect(names.length).toBeGreaterThan(0);
        for (const name of names) {
            expect(name.toLowerCase(), `"${name}" should match "${SEARCH_TERM}"`).toContain(SEARCH_TERM.toLowerCase());
        }
    });

    test('TC20: keeps searched products in the cart after login', async ({
        registeredUser: user,
        productsPage,
        header,
        cartPage,
        signupLoginPage,
    }) => {
        const names = await productsPage.products.getNames();
        expect(names.length).toBeGreaterThan(0);

        await test.step('Add every search result to the cart', async () => {
            for (let i = 0; i < names.length; i++) {
                await productsPage.products.addToCart(i);
                await productsPage.products.cartModal.continueShopping();
            }
        });

        await test.step('Verify cart before login', async () => {
            await header.clickCart();
            await cartPage.expectLoaded();
            await cartPage.expectProducts(names);
        });

        await test.step('Log in', async () => {
            await header.clickSignupLogin();
            await signupLoginPage.login(user.email, user.password);
            await expect(header.loggedInAs(user.name)).toBeVisible();
        });

        await test.step('Verify cart after login', async () => {
            await header.clickCart();
            await cartPage.expectLoaded();
            await cartPage.expectProducts(names);
        });
    });
});
