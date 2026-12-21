import { test, expect } from '../../../fixtures/pageFixtures';

test.describe('Logout User', () => {
    test('TC4: logs out and returns to the login page', async ({
        registeredUser: user,
        page,
        homePage,
        header,
        signupLoginPage,
    }) => {
        await homePage.open();
        await homePage.expectLoaded();

        await header.clickSignupLogin();
        await signupLoginPage.expectLoginHeadingVisible();
        await signupLoginPage.login(user.email, user.password);
        await expect(header.loggedInAs(user.name)).toBeVisible();

        await header.clickLogout();

        await expect(page).toHaveURL(/\/login$/);
        await signupLoginPage.expectLoginHeadingVisible();
        await expect(header.loggedInAs(user.name)).toBeHidden();
    });
});
