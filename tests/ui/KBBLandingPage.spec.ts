import { test } from '@playwright/test';
import { LandingPage } from '../../pages/LandingPage.js';
import testData from '../../test-data/landingPageUITestData.json' with { type: 'json' };

test.describe('KBB Landing Page - UI Validation by Sections', () => {

let landingPage: LandingPage;

test.beforeEach(async ({ page }) => {
landingPage = new LandingPage(page);
await landingPage.navigateToLandingPage();
});

// ===== STATIC SECTIONS =====

test('Header Section', async () => {
await landingPage.assertHeader(testData.headerSection);
});

test('Hero Section', async () => {
await landingPage.assertHero(testData.heroSection);
});

test('Dealer Info Section', async () => {
await landingPage.assertDealerInfo(testData.dealerInfoSection);
});

// ===== DYNAMIC ENTRY =====

test('Dynamic Entry - Default (VIN)', async () => {
  await landingPage.assertDynamicEntryDefault(testData.dynamicEntryForm);
});

test('Dynamic Entry - License Plate Flow', async () => {
  await landingPage.assertLicensePlateFlow(testData.dynamicEntry_licensePlateFlow);
});

test('Dynamic Entry - Make Model Flow', async () => {
  await landingPage.assertMakeModelFlow(testData.dynamicEntry_makeModelFlow);
});

test('Dynamic Entry - Mileage Flow', async () => {
  await landingPage.assertMileageFlow(
    testData.dynamicEntry_mileageFlow,
    testData.dynamicEntry_mileageFlow._flow
  );
});

// ===== MODALS =====

test('Where Is My VIN Modal', async () => {
await landingPage.assertWhereIsMyVinModal(testData.whereIsVinModal);
});

test('Have Existing Offer Flow', async () => {
await landingPage.assertHaveExistingOffer(testData.haveExistingOfferSection);
});

// ===== REMAINING SECTIONS =====

test('Why Enter VIN Section', async () => {
await landingPage.assertWhyEnterMyVin(testData.whyEnterVinSection);
});

test('Legal Disclaimer Section', async () => {
await landingPage.assertLegalDisclaimer(testData.legalDisclaimerSection);
});

test('Step By Step Section', async () => {
await landingPage.assertStepByStep(testData.stepByStepSection);
});

test('FAQ Section', async () => {
await landingPage.assertFAQ(testData.faqSection);
});

test('Footer Section', async () => {
await landingPage.assertFooter(testData.footerSection);
});

});
