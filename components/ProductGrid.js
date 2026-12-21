import { CartModal } from './CartModal';

/**
 * A grid of product cards. Used for the main listing (".features_items" on home,
 * products, search, category and brand pages) and the home page's recommended items.
 */
export class ProductGrid {
    /**
     * @param {import('@playwright/test').Page} page
     * @param {string} rootSelector
     */
    constructor(page, rootSelector = '.features_items') {
        this.root = page.locator(rootSelector);
        this.title = this.root.locator('h2.title');
        this.cards = this.root.locator('.product-image-wrapper');
        this.names = this.root.locator('.productinfo p');
        this.cartModal = new CartModal(page);
    }

    card(index) {
        return this.cards.nth(index);
    }

    async getName(index) {
        return (await this.card(index).locator('.productinfo p').innerText()).trim();
    }

    async getNames() {
        return (await this.names.allInnerTexts()).map((name) => name.trim());
    }

    /** Adds the product at `index` to the cart and waits for the "Added!" dialog. */
    async addToCart(index) {
        const card = this.card(index);
        const overlayButton = card.locator('.product-overlay .add-to-cart');
        if (await overlayButton.count()) {
            // Listing cards reveal the button in an overlay on hover.
            await card.hover();
            await overlayButton.click();
        } else {
            // Recommended items have no overlay.
            await card.locator('.productinfo .add-to-cart').click();
        }
        await this.cartModal.expectVisible();
    }

    async viewProduct(index) {
        await this.card(index).getByRole('link', { name: 'View Product' }).click();
    }
}
