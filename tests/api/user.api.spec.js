import { test, expect } from '../../fixtures/pageFixtures';
import { API_MESSAGES } from '../../utils/constants';
import { generateUser } from '../../utils/dataGenerator';

test.describe('API - User account', () => {
    test('API 7: POST verifyLogin with valid details', async ({ apiHelper, registeredUser: user }) => {
        const { body } = await apiHelper.verifyLogin({ email: user.email, password: user.password });

        expect(body.responseCode).toBe(200);
        expect(body.message).toBe(API_MESSAGES.userExists);
    });

    test('API 8: POST verifyLogin without email is a bad request', async ({ apiHelper }) => {
        const { body } = await apiHelper.verifyLogin({ password: 'anything' });

        expect(body.responseCode).toBe(400);
        expect(body.message).toBe(API_MESSAGES.loginParamMissing);
    });

    test('API 9: DELETE verifyLogin is not supported', async ({ apiHelper }) => {
        const { body } = await apiHelper.deleteVerifyLogin();

        expect(body.responseCode).toBe(405);
        expect(body.message).toBe(API_MESSAGES.methodNotSupported);
    });

    test('API 10: POST verifyLogin with invalid details', async ({ apiHelper }) => {
        const unknown = generateUser();
        const { body } = await apiHelper.verifyLogin({ email: unknown.email, password: unknown.password });

        expect(body.responseCode).toBe(404);
        expect(body.message).toBe(API_MESSAGES.userNotFound);
    });

    test('API 11 + 12: creates and deletes a user account', async ({ apiHelper, newUser: user }) => {
        const created = await apiHelper.createAccount(user);
        expect(created.body.responseCode).toBe(201);
        expect(created.body.message).toBe(API_MESSAGES.userCreated);

        const deleted = await apiHelper.deleteAccount(user.email, user.password);
        expect(deleted.body.responseCode).toBe(200);
        expect(deleted.body.message).toBe(API_MESSAGES.accountDeleted);

        const loginAfterDelete = await apiHelper.verifyLogin({ email: user.email, password: user.password });
        expect(loginAfterDelete.body.responseCode).toBe(404);
    });

    test('API 13: PUT updateAccount updates user details', async ({ apiHelper, registeredUser: user }) => {
        const updated = { ...user, name: `${user.name} Updated`, city: 'Updated City', company: 'Updated Co' };

        const { body } = await apiHelper.updateAccount(updated);
        expect(body.responseCode).toBe(200);
        expect(body.message).toBe(API_MESSAGES.userUpdated);

        const detail = await apiHelper.getUserDetailByEmail(user.email);
        expect(detail.body.user).toEqual(expect.objectContaining({
            name: updated.name,
            city: updated.city,
            company: updated.company,
        }));
    });

    test('API 14: GET getUserDetailByEmail returns the user', async ({ apiHelper, registeredUser: user }) => {
        const { body } = await apiHelper.getUserDetailByEmail(user.email);

        expect(body.responseCode).toBe(200);
        expect(body.user).toEqual(expect.objectContaining({
            name: user.name,
            email: user.email,
            first_name: user.firstName,
            last_name: user.lastName,
            company: user.company,
            address1: user.address,
            address2: user.address2,
            country: user.country,
            state: user.state,
            city: user.city,
            zipcode: user.zipcode,
        }));
    });
});
