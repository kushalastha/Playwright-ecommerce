import { test, expect } from '../../../fixtures/pageFixtures';
import productData from '../../../test-data/products.json';

test.describe('Categories and brands', () => {
    test('TC18: shows category products from the sidebar', async ({ page, homePage, productsPage }) => {
        const [women, men] = productData.categories;

        await homePage.open();
        await homePage.sidebar.expectCategoriesVisible();

        await homePage.sidebar.openCategory(women.main, women.sub);
        await expect(page).toHaveURL(/\/category_products\/\d+/);
        await productsPage.expectListingTitle(women.heading);

        await productsPage.sidebar.openCategory(men.main, men.sub);
        await expect(page).toHaveURL(/\/category_products\/\d+/);
        await productsPage.expectListingTitle(men.heading);
    });

    test('TC19: shows brand products from the sidebar', async ({ page, homePage, header, productsPage }) => {
        const [firstBrand, secondBrand] = productData.brands;

        await homePage.open();
        await header.clickProducts();
        await productsPage.sidebar.expectBrandsVisible();

        await productsPage.sidebar.openBrand(firstBrand);
        await expect(page).toHaveURL(/\/brand_products\//);
        await productsPage.expectListingTitle(`Brand - ${firstBrand} Products`);

        await productsPage.sidebar.openBrand(secondBrand);
        await expect(page).toHaveURL(/\/brand_products\//);
        await productsPage.expectListingTitle(`Brand - ${secondBrand} Products`);
    });
});
