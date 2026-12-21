import { expect } from '@playwright/test';

/** Left sidebar with the Category accordion and Brands list (home and product listing pages). */
export class Sidebar {
    constructor(page) {
        this.page = page;
        this.categoryHeading = page.locator('.left-sidebar').getByRole('heading', { name: 'Category' });
        this.categoryPanel = page.locator('#accordian');
        this.brandsHeading = page.locator('.brands_products').getByRole('heading', { name: 'Brands' });
        this.brandsPanel = page.locator('.brands_products');
    }

    async expectCategoriesVisible() {
        await expect(this.categoryHeading).toBeVisible();
        await expect(this.categoryPanel).toBeVisible();
    }

    async expectBrandsVisible() {
        await expect(this.brandsHeading).toBeVisible();
        await expect(this.brandsPanel.locator('a').first()).toBeVisible();
    }

    /**
     * Expands a top-level category and clicks one of its sub-categories.
     * @param {string} main e.g. 'Women'
     * @param {string} sub  e.g. 'Tops'
     */
    async openCategory(main, sub) {
        await this.categoryPanel.locator(`a[href="#${main}"]`).click();
        await this.page.locator(`#${main}`).getByRole('link', { name: sub, exact: true }).click();
    }

    /** @param {string} brand e.g. 'Polo' */
    async openBrand(brand) {
        await this.brandsPanel.locator(`a[href="/brand_products/${brand}"]`).click();
    }
}
