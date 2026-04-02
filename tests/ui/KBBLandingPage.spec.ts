import { test } from '@playwright/test';
import { LandingPage } from '../../pages/LandingPage.js';
import testData from '../../test-data/ui/landingPageUITestData.json' with { type: 'json' };
import { label, severity, owner, step, attachment } from 'allure-js-commons';

test.describe('KBB Landing Page - UI Validation by Sections', () => {
    let landingPage: LandingPage;

    test.beforeEach(async ({ page }) => {
        landingPage = new LandingPage(page);
        await landingPage.navigateToLandingPage();
    });

    Object.keys(testData).forEach(section => {
        test.skip(`Verify element displays in ${section}`, async ({ page }) => {
            // Thêm metadata cho report
            label('feature', section);
            severity('critical');
            owner('HaVH16');

            // Ghi step chi tiết
            await step(`Assert section: ${section}`, async () => {
                await landingPage.assertSection(testData[section as keyof typeof testData]);

                // Attach screenshot minh họa
                await attachment(
                    `Screenshot - ${section}`,
                    await page.screenshot(),
                    'image/png'
                );
            });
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
