import { test, expect } from '../../../fixtures/pageFixtures';
import { generateUser } from '../../../utils/dataGenerator';
import productData from '../../../test-data/products.json';

test.describe('Cart', () => {
    test.beforeEach(async ({ homePage }) => {
        await homePage.open();
        await homePage.expectLoaded();
    });

    test('TC11: subscribes to the newsletter from the cart page', async ({ header, cartPage, footer }) => {
        await header.clickCart();
        await cartPage.expectLoaded();

        await footer.scrollToFooter();
        await footer.expectSubscriptionHeadingVisible();
        await footer.subscribe(generateUser().email);
        await footer.expectSubscribed();
    });

    test('TC12: adds two products and verifies price, quantity and total', async ({ header, productsPage, cartPage }) => {
        await header.clickProducts();
        await productsPage.expectAllProductsPage();
        const grid = productsPage.products;

        const firstName = await grid.getName(0);
        const secondName = await grid.getName(1);

        await grid.addToCart(0);
        await grid.cartModal.continueShopping();
        await grid.addToCart(1);
        await grid.cartModal.viewCart();

        await cartPage.expectLoaded();
        await cartPage.expectProducts([firstName, secondName]);

        for (const name of [firstName, secondName]) {
            const { price, quantity, total } = await cartPage.getRowDetails(name);
            expect(price, `${name} price`).toBeGreaterThan(0);
            expect(quantity, `${name} quantity`).toBe(1);
            expect(total, `${name} total`).toBe(price * quantity);
        }
    });

    test('TC13: adds a product with a specific quantity from the detail page', async ({
        homePage,
        productDetailPage,
        cartPage,
    }) => {
        const quantity = productData.detailQuantity;

        await homePage.products.viewProduct(0);
        await productDetailPage.expectLoaded();
        const productName = (await productDetailPage.name.innerText()).trim();

        await productDetailPage.setQuantity(quantity);
        await productDetailPage.addToCart();
        await productDetailPage.cartModal.viewCart();

        await cartPage.expectLoaded();
        const row = await cartPage.getRowDetails(productName);
        expect(row.quantity).toBe(quantity);
        expect(row.total).toBe(row.price * quantity);
    });

    test('TC17: removes a product from the cart', async ({ homePage, header, cartPage }) => {
        const productName = await homePage.products.getName(0);
        await homePage.products.addToCart(0);
        await homePage.products.cartModal.continueShopping();

        await header.clickCart();
        await cartPage.expectLoaded();
        await cartPage.expectProducts([productName]);

        await cartPage.removeProduct(productName);
        await cartPage.expectEmpty();
    });

    test('TC22: adds a recommended item to the cart', async ({ homePage, cartPage }) => {
        await homePage.scrollToRecommendedItems();

        const productName = await homePage.recommendedItems.getName(0);
        await homePage.recommendedItems.addToCart(0);
        await homePage.recommendedItems.cartModal.viewCart();

        await cartPage.expectLoaded();
        await cartPage.expectProducts([productName]);
    });
});
