import { test } from '@playwright/test';
import { LandingPage } from '../../pages/LandingPage.js';
import testData from '../../test-data/landingPageUITestData.json' with { type: 'json' };

test.describe('KBB Landing Page - UI Validation by Sections', () => {

    let landingPage: LandingPage;

    test.beforeEach(async ({ page }) => {
        landingPage = new LandingPage(page);
        await landingPage.navigateToLandingPage();
    });

    Object.keys(testData).forEach(section => {
        test.only(`Verify element displays in ${section}`, async () => {
            await landingPage.assertSection(testData[section as keyof typeof testData]);
        });
    });
});
