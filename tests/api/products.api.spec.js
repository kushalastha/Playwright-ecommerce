import { test, expect } from '../../fixtures/pageFixtures';
import { API_MESSAGES } from '../../utils/constants';
import productData from '../../test-data/products.json';

test.describe('API - Products', () => {
    test('API 1: GET productsList returns all products', async ({ apiHelper }) => {
        const { status, body } = await apiHelper.getProductsList();

        expect(status).toBe(200);
        expect(body.responseCode).toBe(200);
        expect(body.products.length).toBeGreaterThan(0);
        for (const product of body.products) {
            expect(product).toEqual(expect.objectContaining({
                id: expect.any(Number),
                name: expect.any(String),
                price: expect.stringMatching(/^Rs\. \d+/),
                brand: expect.any(String),
                category: expect.objectContaining({ category: expect.any(String) }),
            }));
        }
    });

    test('API 2: POST productsList is not supported', async ({ apiHelper }) => {
        const { body } = await apiHelper.postProductsList();

        expect(body.responseCode).toBe(405);
        expect(body.message).toBe(API_MESSAGES.methodNotSupported);
    });

    for (const term of productData.apiSearchTerms) {
        test(`API 5: POST searchProduct returns products for "${term}"`, async ({ apiHelper }) => {
            const { body } = await apiHelper.searchProduct(term);

            expect(body.responseCode).toBe(200);
            expect(body.products.length).toBeGreaterThan(0);
        });
    }

    test('API 6: POST searchProduct without search_product is a bad request', async ({ apiHelper }) => {
        const { body } = await apiHelper.searchProduct();

        expect(body.responseCode).toBe(400);
        expect(body.message).toBe(API_MESSAGES.searchParamMissing);
    });
});
