import { test } from '@playwright/test';
import { LandingPage } from '../../pages/LandingPage.js';
import validationData from '../../test-data/function/landingPageValidationTestData.json' with { type: 'json' };
import { label, severity, owner, step, attachment } from 'allure-js-commons';

test.describe('KBB Landing Page - Validation Tests', () => {
    let landingPage: LandingPage;

    test.beforeEach(async ({ page }) => {
        landingPage = new LandingPage(page);
        // Always start from the landing page for each validation test
        await landingPage.navigateToLandingPage();
    });

    // ===== LOOP ALL TEST CASES =====
    validationData.validationTests.forEach((testCase: any) => {

        test.skip(`Validate: ${testCase.name}`, async ({ page }) => {

            // ===== ALLURE METADATA =====
            label('feature', 'Validation');
            label('testcase', testCase.name);
            severity(testCase.shouldPass ? 'normal' : 'critical');
            owner('Ha');

            // ===== STEP =====
            await step(`Execute validation: ${testCase.name}`, async () => {
                await landingPage.validateFieldFromData(testCase);
            });

            // ===== SCREENSHOT =====
            await attachment(
                `Screenshot - ${testCase.name}`,
                await page.screenshot(),
                'image/png'
            );
        });

    });

});