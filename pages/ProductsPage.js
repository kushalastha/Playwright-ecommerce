import { expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { ProductGrid } from '../components/ProductGrid';
import { Sidebar } from '../components/Sidebar';
import { ROUTES } from '../utils/constants';

/**
 * /products and the pages that share its layout: search results,
 * /category_products/:id and /brand_products/:brand.
 */
export class ProductsPage extends BasePage {
    constructor(page) {
        super(page);
        this.searchInput = page.locator('#search_product');
        this.searchButton = page.locator('#submit_search');
        this.products = new ProductGrid(page, '.features_items');
        this.sidebar = new Sidebar(page);
    }

    async open() {
        await this.navigateTo(ROUTES.products);
    }

    async expectAllProductsPage() {
        await expect(this.page).toHaveURL(/\/products$/);
        await expect(this.products.title).toHaveText('All Products');
        await expect(this.products.cards.first()).toBeVisible();
    }

    async search(term) {
        await this.searchInput.fill(term);
        await this.searchButton.click();
    }

    async expectSearchedProductsPage() {
        await expect(this.products.title).toHaveText('Searched Products');
    }

    /** Heading text such as "Women - Tops Products" or "Brand - Polo Products". */
    async expectListingTitle(text) {
        await expect(this.products.title).toHaveText(text);
        await expect(this.products.cards.first()).toBeVisible();
    }
}
