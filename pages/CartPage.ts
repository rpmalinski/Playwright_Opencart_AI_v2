import { Page, Locator } from '@playwright/test';
import { APP_VERSION, AppVersion } from '../config/appVersion';

export class CartPage {
    private readonly page: Page;

    // Locators
    private readonly cartHeading: Locator;
    private readonly productNameCell: Locator;
    private readonly quantityInput: Locator;
    private readonly unitPriceCell: Locator;
    private readonly totalCell: Locator;

    constructor(page: Page, version: AppVersion = APP_VERSION) {
        this.page = page;

        // Version-specific locators (add a key per AppVersion when a new version lands)
        const productNameCell: Record<AppVersion, Locator> = {
            v1: page.locator('table.table-bordered td.text-left a'),
            v2: page.locator('table.table-bordered td.text-start a'),
        };
        const unitPriceCell: Record<AppVersion, Locator> = {
            v1: page.getByRole('cell', { name: '$' }).first(),
            v2: page.locator('table.table-bordered').nth(1).locator('tbody tr td.text-end').first(),
        };
        const totalCell: Record<AppVersion, Locator> = {
            v1: page.getByRole('cell', { name: '$' }).nth(1),
            v2: page.locator('table.table-bordered').nth(1).locator('tfoot tr:last-child td.text-end').last(),
        };

        // Initialize locators
        this.cartHeading = page.getByRole('heading', { name: 'Shopping Cart' });
        this.productNameCell = productNameCell[version];
        this.quantityInput = page.locator('table.table-bordered input[name*="quantity"]');
        this.unitPriceCell = unitPriceCell[version];
        this.totalCell = totalCell[version];
    }

    /**
     * Verifies the shopping cart page is displayed
     * @returns Promise<boolean> - true if the cart heading is visible
     */
    async isCartPageExists(): Promise<boolean> {
        try {
            return await this.cartHeading.isVisible();
        } catch (error) {
            console.log(`Error checking cart page: ${error}`);
            return false;
        }
    }

    /**
     * Gets the product name in the cart
     * @returns Promise<string> - The product name text
     */
    async getProductName(): Promise<string> {
        return await this.productNameCell.textContent() ?? '';
    }

    /**
     * Gets the quantity value from the cart
     * @returns Promise<string> - The quantity value
     */
    async getQuantity(): Promise<string> {
        return await this.quantityInput.inputValue();
    }

    /**
     * Gets the unit price text from the cart
     * @returns Promise<string> - The unit price text
     */
    async getUnitPrice(): Promise<string> {
        return await this.unitPriceCell.first().textContent() ?? '';
    }

    /**
     * Gets the total price text from the cart
     * @returns Promise<string> - The total price text
     */
    async getTotalPrice(): Promise<string> {
        return await this.totalCell.first().textContent() ?? '';
    }
}