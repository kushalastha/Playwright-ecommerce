import { test, expect } from '../../../fixtures/pageFixtures';
import { generateUser } from '../../../utils/dataGenerator';
import productData from '../../../test-data/products.json';

test.describe('Product details', () => {
    test.beforeEach(async ({ homePage, header, productsPage }) => {
        await homePage.open();
        await homePage.expectLoaded();
        await header.clickProducts();
        await productsPage.expectAllProductsPage();
    });

    test('TC8: shows all products and the first product detail page', async ({ productsPage, productDetailPage }) => {
        await expect(productsPage.products.cards).not.toHaveCount(0);

        await productsPage.products.viewProduct(0);

        await productDetailPage.expectLoaded();
        await productDetailPage.expectDetails(productData.productDetail);
    });

    test('TC21: adds a review on a product', async ({ productsPage, productDetailPage }) => {
        const reviewer = generateUser();

        await productsPage.products.viewProduct(0);
        await productDetailPage.expectLoaded();
        await productDetailPage.expectWriteReviewVisible();

        await productDetailPage.submitReview(reviewer.name, reviewer.email, 'Great quality and fast delivery. (automated review)');
        await productDetailPage.expectReviewSubmitted();
    });
});
