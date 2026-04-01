import { test } from '@playwright/test';
import { LandingPage } from '../../pages/LandingPage.js';
import testData from '../../test-data/landingPageUITestData.json' with { type: 'json' };
import { only } from 'node:test';

test.describe('KBB Landing Page - UI Validation by Sections', () => {

    let landingPage: LandingPage;

    test.beforeEach(async ({ page }) => {
        landingPage = new LandingPage(page);
        await landingPage.navigateToLandingPage();
    });

    Object.keys(testData).forEach(section => {
        test(`Verify element displays in ${section}`, async () => {
            await landingPage.assertSection(testData[section as keyof typeof testData]);
        });
    });


    // test('Verify dynamic entry section behavior', async () => {
    //     await landingPage.assertDynamicEntrySection(testData.dynamicEntryForm);
    // });

    // test('Verify mileage entry section behavior', async () => {
    //     await landingPage.assertMileageEntrySection(testData.dynamicEntry_mileageFlow);
    // });

    // test.only('Verify existing offer section behavior', async () => {
    //     await landingPage.assertHaveExistingOfferSection(testData.haveExistingOfferSection);
    // });

});
