import { test } from '../../fixtures/pageFixtures';
import { generateUser } from '../../utils/dataGenerator';

test.describe('Home page', () => {
    test.beforeEach(async ({ homePage }) => {
        await homePage.open();
        await homePage.expectLoaded();
    });

    test('TC7: navigates to the Test Cases page', async ({ header, testCasesPage }) => {
        await header.clickTestCases();
        await testCasesPage.expectLoaded();
    });

    test('TC10: subscribes to the newsletter from the home page', async ({ footer }) => {
        await footer.scrollToFooter();
        await footer.expectSubscriptionHeadingVisible();
        await footer.subscribe(generateUser().email);
        await footer.expectSubscribed();
    });

    test('TC25: scrolls up using the arrow button', async ({ homePage, footer }) => {
        await footer.scrollToFooter();
        await footer.expectSubscriptionHeadingVisible();

        await footer.clickScrollUp();
        await homePage.expectHeroTextInViewport();
    });

    test('TC26: scrolls up without the arrow button', async ({ homePage, footer }) => {
        await footer.scrollToFooter();
        await footer.expectSubscriptionHeadingVisible();

        await homePage.scrollToTop();
        await homePage.expectHeroTextInViewport();
    });
});
