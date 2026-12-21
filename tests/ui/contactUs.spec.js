import path from 'path';
import { test } from '../../fixtures/pageFixtures';
import { generateUser } from '../../utils/dataGenerator';
import testData from '../../test-data/users.json';

const UPLOAD_FILE = path.join(__dirname, '../../test-data/upload/sample.txt');

test.describe('Contact Us', () => {
    test('TC6: submits the contact form with an attachment', async ({ homePage, header, contactUsPage }) => {
        const sender = generateUser();

        await homePage.open();
        await homePage.expectLoaded();

        await header.clickContactUs();
        await contactUsPage.expectLoaded();

        await contactUsPage.fillForm(
            { name: sender.name, email: sender.email, ...testData.contactMessage },
            UPLOAD_FILE,
        );
        await contactUsPage.submit();
        await contactUsPage.expectSubmitted();

        await contactUsPage.clickHome();
        await homePage.expectLoaded();
    });
});
