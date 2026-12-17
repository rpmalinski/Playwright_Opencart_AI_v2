import { Page, Locator } from '@playwright/test';
import { APP_VERSION, AppVersion } from '../config/appVersion';

export class MyAccountPage {
    private readonly page: Page;

    // Locators
    private readonly myAccountHeading: Locator;
    private readonly myAccountDropdown: Locator;
    private readonly logoutLink: Locator;

    constructor(page: Page, version: AppVersion = APP_VERSION) {
        this.page = page;

        // Version-specific locators (add a key per AppVersion when a new version lands)
        const myAccountDropdown: Record<AppVersion, Locator> = {
            v1: page.getByRole('link', { name: ' My Account' }),
            v2: page.getByRole('button', { name: 'My Account' }),
        };
        const logoutLink: Record<AppVersion, Locator> = {
            v1: page.locator('#top-links').getByRole('link', { name: 'Logout' }),
            v2: page.locator('#top').getByRole('link', { name: 'Logout' }),
        };

        // Initialize locators
        this.myAccountHeading = page.locator('#content').getByRole('heading', { name: 'My Account' });
        this.myAccountDropdown = myAccountDropdown[version];
        this.logoutLink = logoutLink[version];
    }

    /**
     * Verifies the My Account page is displayed (auto-waits for the heading)
     * @returns Promise<boolean> - true if the My Account heading is visible
     */
    async isMyAccountPageExists(): Promise<boolean> {
        try {
            await this.myAccountHeading.waitFor({ state: 'visible', timeout: 10000 });
            return true;
        } catch (error) {
            console.log(`Error checking My Account page: ${error}`);
            return false;
        }
    }

    /**
     * Opens the My Account dropdown menu
     */
    async openMyAccountDropdown(): Promise<void> {
        await this.myAccountDropdown.click();
    }

    /**
     * Clicks the Logout link from the My Account dropdown
     */
    async clickLogout(): Promise<void> {
        await this.logoutLink.click();
    }
}