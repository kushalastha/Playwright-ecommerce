import { expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { ProductGrid } from '../components/ProductGrid';
import { Sidebar } from '../components/Sidebar';
import { ROUTES, UI_MESSAGES } from '../utils/constants';

export class HomePage extends BasePage {
    constructor(page) {
        super(page);
        this.heroHeading = page.locator('#slider-carousel .item.active h2');
        this.products = new ProductGrid(page, '.features_items');
        this.recommendedHeading = page.locator('.recommended_items').getByRole('heading', { name: 'recommended items' });
        this.recommendedItems = new ProductGrid(page, '#recommended-item-carousel .item.active');
        this.sidebar = new Sidebar(page);
    }

    async open() {
        await this.navigateTo(ROUTES.home);
    }

    async expectLoaded() {
        await expect(this.page).toHaveURL(/automationexercise\.com\/?$/);
        await expect(this.page).toHaveTitle('Automation Exercise');
        await expect(this.heroHeading.first()).toBeVisible();
    }

    /** Used to confirm the page is scrolled back to the top. */
    async expectHeroTextInViewport() {
        await expect.poll(() => this.page.evaluate(() => window.scrollY)).toBe(0);
        await expect(this.heroHeading.first()).toHaveText(UI_MESSAGES.heroText);
        await expect(this.heroHeading.first()).toBeInViewport();
    }

    async scrollToTop() {
        await this.page.evaluate(() => window.scrollTo(0, 0));
    }

    async scrollToRecommendedItems() {
        await this.recommendedHeading.scrollIntoViewIfNeeded();
        await expect(this.recommendedHeading).toBeVisible();
    }
}
