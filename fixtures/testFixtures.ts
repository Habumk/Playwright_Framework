import { test as base } from '@playwright/test';
import { LandingPage } from '../pages/LandingPage.js';
import { VehicleDetailsPage } from '../pages/VehicleDetailsPage.js';
import { ImageUploadPage } from '../pages/ImageUploadPage.js';
import { VehicleConditionPage } from '../pages/VehicleConditionPage.js';
import { YourInfoPage } from '../pages/YourInfoPage.js';
import { OfferCertificatePage } from '../pages/OfferCertificatePage.js';

/**
 * Custom test fixture with pre-initialized page objects
 * Using on test files: import { test, expect } from '../fixtures/testFixtures';
 */

type TestFixtures = {
    landingPage: LandingPage;
    vehicleDetailsPage: VehicleDetailsPage;
    imageUploadPage: ImageUploadPage;
    vehicleConditionPage: VehicleConditionPage;
    offerCertificatePage: OfferCertificatePage;
    yourInfoPage: YourInfoPage;
};

export const test = base.extend<TestFixtures>({

    landingPage: async ({ page }, use) => {
        await use(new LandingPage(page));
    },

    vehicleDetailsPage: async ({ page }, use) => {
        await use(new VehicleDetailsPage(page));
    },

    imageUploadPage: async ({ page }, use) => {
        await use(new ImageUploadPage(page));
    },

    vehicleConditionPage: async ({ page }, use) => {
        await use(new VehicleConditionPage(page));
    },

    yourInfoPage: async ({ page }, use) => {
        await use(new YourInfoPage(page));
    },

    offerCertificatePage: async ({ page }, use) => {
        await use(new OfferCertificatePage(page));
    },

});

export { expect } from '@playwright/test';

test.afterEach(async ({ page, context }) => {
  // Close page
  await page.close();

  // Clear cookies, localStorage, sessionStorage
  await context.clearCookies();
  await context.clearPermissions();
});

