import { test, expect } from '../../../fixtures/pageFixtures';
import { generateUser } from '../../../utils/dataGenerator';

test.describe('Login User', () => {
    test.beforeEach(async ({ homePage, header, signupLoginPage }) => {
        await homePage.open();
        await homePage.expectLoaded();
        await header.clickSignupLogin();
        await signupLoginPage.expectLoginHeadingVisible();
    });

    test('TC2: logs in with correct email and password', async ({
        registeredUser: user,
        header,
        signupLoginPage,
        accountStatusPage,
    }) => {
        await signupLoginPage.login(user.email, user.password);
        await expect(header.loggedInAs(user.name)).toBeVisible();

        await header.clickDeleteAccount();
        await accountStatusPage.expectAccountDeleted();
    });

    test('TC3: shows an error for incorrect email and password', async ({ signupLoginPage }) => {
        const unknownUser = generateUser(); // never registered
        await signupLoginPage.login(unknownUser.email, unknownUser.password);

        await signupLoginPage.expectLoginError();
    });
});
