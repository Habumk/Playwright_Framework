import { test, expect } from '../../fixtures/testFixtures.js';
import { loadJsonData } from '../../utils/data.util.js';

const vehicleData = loadJsonData('./test-data/happyCaseData.json');
const landingPageUIData = loadJsonData('./test-data/landingPageUITestData.json');

/**
 * Landing Page UI Verification Test Suite
 * Tests all UI elements on the landing page using the verifyLandingPageUIElements method
 * Uses switch case pattern to assign locators and verify visibility + text content
 */
test.describe('Landing Page - UI Elements Verification', () => {

    vehicleData.forEach((data: any) => {
        // Determine entry type for test label
        const entryType = data.landingPageData.entryType;
        const entryValue = entryType === 'vin' 
          ? data.landingPageData.vinInput.vin 
          : data.landingPageData.licensePlateInput.licensePlate;

        test(`Verify all UI elements on initial load - ${entryType.toUpperCase()}: ${entryValue}`, async ({ landingPage, page }) => {

            await test.step('Step 1: Navigate to Landing Page', async () => {
                await landingPage.navigateToLandingPage(data.url);
                await page.waitForLoadState('networkidle');
            });

            await test.step('Step 2: Verify Landing Page UI Elements', async () => {
                // Call the comprehensive UI verification method
                // This method uses switch case to check each element
                // and verifies visibility and text content against expectedText
                await landingPage.verifyLandingPageUIElements(landingPageUIData);
            });

        });

    });

    test('Verify specific UI elements subset', async ({ landingPage, page }) => {
        // This test demonstrates how to verify only specific elements instead of all
        const url = vehicleData[0].url;

        await test.step('Step 1: Navigate to Landing Page', async () => {
            await landingPage.navigateToLandingPage(url);
            await page.waitForLoadState('networkidle');
        });

        await test.step('Step 2: Verify Header and Hero Section Only', async () => {
            const headerAndHeroData = {
                "headerSection": landingPageUIData.headerSection,
                "heroSection": landingPageUIData.heroSection
            };

            await landingPage.verifyLandingPageUIElements(headerAndHeroData);
        });

        await test.step('Step 3: Verify Dynamic Entry Form Only', async () => {
            const formData = {
                "dynamicEntryForm": landingPageUIData.dynamicEntryForm
            };

            await landingPage.verifyLandingPageUIElements(formData);
        });

        await test.step('Step 4: Verify Step-by-Step and FAQ Sections', async () => {
            const bottomSectionsData = {
                "stepByStepSection": landingPageUIData.stepByStepSection,
                "faqSection": landingPageUIData.faqSection
            };

            await landingPage.verifyLandingPageUIElements(bottomSectionsData);
        });
    });

    test('Verify footer elements are visible', async ({ landingPage, page }) => {
        const url = vehicleData[0].url;

        await test.step('Step 1: Navigate to Landing Page', async () => {
            await landingPage.navigateToLandingPage(url);
            await page.waitForLoadState('networkidle');
        });

        await test.step('Step 2: Verify Footer Section Elements', async () => {
            const footerData = {
                "footerSection": landingPageUIData.footerSection
            };

            await landingPage.verifyLandingPageUIElements(footerData);
        });
    });

});
