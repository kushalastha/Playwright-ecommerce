import { test, expect } from '../../fixtures/pageFixtures';
import { API_MESSAGES } from '../../utils/constants';

test.describe('API - Brands', () => {
    test('API 3: GET brandsList returns all brands', async ({ apiHelper }) => {
        const { status, body } = await apiHelper.getBrandsList();

        expect(status).toBe(200);
        expect(body.responseCode).toBe(200);
        expect(body.brands.length).toBeGreaterThan(0);
        for (const brand of body.brands) {
            expect(brand).toEqual({ id: expect.any(Number), brand: expect.any(String) });
        }
    });

    test('API 4: PUT brandsList is not supported', async ({ apiHelper }) => {
        const { body } = await apiHelper.putBrandsList();

        expect(body.responseCode).toBe(405);
        expect(body.message).toBe(API_MESSAGES.methodNotSupported);
    });
});
