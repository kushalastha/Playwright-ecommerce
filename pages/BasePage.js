import { Header } from '../components/Header';
import { Footer } from '../components/Footer';

/** Common behaviour shared by all page objects. */
export class BasePage {
    /** @param {import('@playwright/test').Page} page */
    constructor(page) {
        this.page = page;
        this.header = new Header(page);
        this.footer = new Footer(page);
    }

    async navigateTo(url) {
        await this.page.goto(url);
    }
}
