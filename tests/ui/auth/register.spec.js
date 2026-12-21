import { test, expect } from '../../../fixtures/pageFixtures';

test.describe('Register User', () => {
    test('TC1: registers a new user and deletes the account', async ({
        newUser: user,
        homePage,
        header,
        signupLoginPage,
        signupPage,
        accountStatusPage,
    }) => {
        await test.step('Open home page', async () => {
            await homePage.open();
            await homePage.expectLoaded();
        });

        await test.step('Start signup with name and email', async () => {
            await header.clickSignupLogin();
            await signupLoginPage.expectSignupLoginHeadingVisible();
            await signupLoginPage.fillSignupForm(user.name, user.email);
        });

        await test.step('Fill account information and create account', async () => {
            await signupPage.expectAccountInfoHeadingVisible();
            await signupPage.fillAccountDetails(user);
            await signupPage.createAccount();
            await accountStatusPage.expectAccountCreated();
            await accountStatusPage.clickContinue();
        });

        await test.step('Verify user is logged in', async () => {
            await expect(header.loggedInAs(user.name)).toBeVisible();
        });

        await test.step('Delete account', async () => {
            await header.clickDeleteAccount();
            await accountStatusPage.expectAccountDeleted();
            await accountStatusPage.clickContinue();
        });
    });

    test('TC5: shows an error when registering with an existing email', async ({
        registeredUser,
        homePage,
        header,
        signupLoginPage,
    }) => {
        await homePage.open();
        await homePage.expectLoaded();

        await header.clickSignupLogin();
        await signupLoginPage.expectSignupLoginHeadingVisible();
        await signupLoginPage.fillSignupForm('Another Name', registeredUser.email);

        await signupLoginPage.expectEmailAlreadyExistsError();
    });
});
