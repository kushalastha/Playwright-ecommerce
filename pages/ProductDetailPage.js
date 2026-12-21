import { expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { CartModal } from '../components/CartModal';
import { ROUTES, UI_MESSAGES } from '../utils/constants';

/** /product_details/:id */
export class ProductDetailPage extends BasePage {
    constructor(page) {
        super(page);
        const info = page.locator('.product-information');
        this.name = info.locator('h2');
        this.category = info.locator('p', { hasText: 'Category:' });
        this.price = info.locator('span > span');
        this.availability = info.locator('p', { hasText: 'Availability:' });
        this.condition = info.locator('p', { hasText: 'Condition:' });
        this.brand = info.locator('p', { hasText: 'Brand:' });
        this.quantityInput = info.locator('#quantity');
        this.addToCartButton = info.getByRole('button', { name: 'Add to cart' });
        this.cartModal = new CartModal(page);

        // Review form
        this.writeReviewTab = page.getByRole('link', { name: 'Write Your Review' });
        this.reviewNameInput = page.locator('#review-form #name');
        this.reviewEmailInput = page.locator('#review-form #email');
        this.reviewTextInput = page.locator('#review-form #review');
        this.reviewSubmitButton = page.locator('#button-review');
        this.reviewSuccess = page.locator('#review-section');
    }

    async open(productId) {
        await this.navigateTo(ROUTES.productDetails(productId));
    }

    async expectLoaded() {
        await expect(this.page).toHaveURL(/\/product_details\/\d+/);
        await expect(this.name).toBeVisible();
    }

    /** Checks that every detail field is shown; pass `expected` to also check the values. */
    async expectDetails(expected) {
        const fields = ['name', 'category', 'price', 'availability', 'condition', 'brand'];
        for (const field of fields) {
            await expect(this[field], `${field} should be visible`).toBeVisible();
            if (expected?.[field]) await expect(this[field]).toHaveText(expected[field]);
        }
    }

    async setQuantity(quantity) {
        await this.quantityInput.fill(String(quantity));
    }

    async addToCart() {
        await this.addToCartButton.click();
        await this.cartModal.expectVisible();
    }

    async expectWriteReviewVisible() {
        await expect(this.writeReviewTab).toBeVisible();
    }

    async submitReview(name, email, review) {
        await this.reviewNameInput.fill(name);
        await this.reviewEmailInput.fill(email);
        await this.reviewTextInput.fill(review);
        await this.reviewSubmitButton.click();
    }

    async expectReviewSubmitted() {
        await expect(this.reviewSuccess).toHaveText(UI_MESSAGES.reviewThanks);
    }
}
