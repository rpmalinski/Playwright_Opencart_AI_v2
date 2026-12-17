import { test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { RegisterPage } from '../pages/RegisterPage';
import { SuccessPage } from '../pages/SuccessPage';
import { LoginPage } from '../pages/LoginPage';
import { MyAccountPage } from '../pages/MyAccountPage';
import { LogoutPage } from '../pages/LogoutPage';
import { SearchResultsPage } from '../pages/SearchResultsPage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import { AdminLoginPage } from '../pages/AdminLoginPage';
import { AdminDashboardPage } from '../pages/AdminDashboardPage';
import { AdminCustomerPage } from '../pages/AdminCustomerPage';
import { AppVersion, APP_VERSION } from '../config/appVersion';
import dotenv from 'dotenv';

dotenv.config();

const APP_URL = String(process.env.WEB_APP_URL);

type PageFixtures = {
    appVersion: AppVersion;
    homePage: HomePage;
    registerPage: RegisterPage;
    successPage: SuccessPage;
    loginPage: LoginPage;
    myAccountPage: MyAccountPage;
    logoutPage: LogoutPage;
    searchResultsPage: SearchResultsPage;
    productPage: ProductPage;
    cartPage: CartPage;
    adminLoginPage: AdminLoginPage;
    adminDashboardPage: AdminDashboardPage;
    adminCustomerPage: AdminCustomerPage;
};

export const test = base.extend<PageFixtures>({
    // Registered as an option so it can be set in playwright.config.ts `use`
    // and overridden per spec with test.use({ appVersion: 'v2' }).
    appVersion: [APP_VERSION, { option: true }],
    homePage: async ({ page, appVersion }, use) => {
        await page.goto(APP_URL);
        await use(new HomePage(page, appVersion));
    },
    registerPage: async ({ page }, use) => {
        await use(new RegisterPage(page));
    },
    successPage: async ({ page }, use) => {
        await use(new SuccessPage(page));
    },
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    myAccountPage: async ({ page, appVersion }, use) => {
        await use(new MyAccountPage(page, appVersion));
    },
    logoutPage: async ({ page }, use) => {
        await use(new LogoutPage(page));
    },
    searchResultsPage: async ({ page, appVersion }, use) => {
        await use(new SearchResultsPage(page, appVersion));
    },
    productPage: async ({ page, appVersion }, use) => {
        await use(new ProductPage(page, appVersion));
    },
    cartPage: async ({ page, appVersion }, use) => {
        await use(new CartPage(page, appVersion));
    },
    adminLoginPage: async ({ page }, use) => {
        await use(new AdminLoginPage(page));
    },
    adminDashboardPage: async ({ page }, use) => {
        await use(new AdminDashboardPage(page));
    },
    adminCustomerPage: async ({ page }, use) => {
        await use(new AdminCustomerPage(page));
    },
});

export { expect } from '@playwright/test';