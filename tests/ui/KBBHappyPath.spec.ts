import { test, expect } from '../../fixtures/testFixtures.js';
import { loadJsonData } from '../../utils/data.util.js';

const vehicleData = loadJsonData('./test-data/happyCaseData.json');

/**
 * Happy Path Test Suite - Instant Cash Offer
 * Tests the basic flow: Entry (VIN or License Plate) → Vehicle details → Image upload → Vehicle condition → User info → Offer certificate
 * Data driven - automatically selects VIN or License Plate entry based on test data
 */
test.describe('Instant Cash Offer - Happy Path', () => {

    vehicleData.forEach((data: any) => {
        // Determine entry type and create test label
        const entryType = data.landingPageData.entryType;
        const entryValue = entryType === 'vin' 
          ? data.landingPageData.vinInput.vin 
          : data.landingPageData.licensePlateInput.licensePlate;
        
        test(`Get instant cash offer with ${entryType.toUpperCase()}: ${entryValue}`, async ({ landingPage, vehicleDetailsPage, imageUploadPage, vehicleConditionPage, yourInfoPage, offerCertificatePage }) => {

            await test.step('Step 1: Navigate to Landing Page', async () => {
                await landingPage.navigateToLandingPage(data.landingPageData.url);
            });

            await test.step('Step 2: Complete Entry Form - Data-driven flow', async () => {
                // Data determines the flow (VIN or License Plate) - no if-else needed
                await landingPage.completeLandingEntry({
                    entryType: data.landingPageData.entryType,
                    vinInput: data.landingPageData.vinInput,
                    licensePlateInput: data.landingPageData.licensePlateInput,
                    mileage: data.landingPageData.mileage
                });
            });

            await test.step('Step 3: Complete Vehicle Details', async () => {
                await vehicleDetailsPage.completeVehicleDetailsHappyCaseVIN(data.vehicleDetailsData.color);
            });

            await test.step('Step 4: Upload Vehicle Images', async () => {
                await imageUploadPage.uploadMultipleImages([
                    { zone: 'front', filePath: data.imageUploadData.vehicleImages.frontImagePath },
                    { zone: 'rear', filePath: data.imageUploadData.vehicleImages.rearImagePath },
                    { zone: 'driverSide', filePath: data.imageUploadData.vehicleImages.driverSideImagePath },
                    { zone: 'passengerSide', filePath: data.imageUploadData.vehicleImages.passengerSideImagePath },
                    { zone: 'dashboard', filePath: data.imageUploadData.vehicleImages.dashboardImagePath },
                    { zone: 'seating', filePath: data.imageUploadData.vehicleImages.seatingImagePath },
                ]);
            });

            await test.step('Step 5: Assess Vehicle Condition', async () => {
                await vehicleConditionPage.completeHoodCondition(
                    data.vehicleConditionData.hoodDamage.options,
                    data.vehicleConditionData.hoodDamage.dings
                );
            });

            await test.step('Step 6: Enter Your Info', async () => {
                await yourInfoPage.completeYourInfoHappyCase(
                    data.userInfoData.firstName,
                    data.userInfoData.lastName,
                    data.userInfoData.email,
                    data.userInfoData.phone,
                    data.userInfoData.zipCode
                );
            });

            await test.step('Step 7: Verify Offer Certificate', async () => {
                expect(await offerCertificatePage.verifyHappyCaseIsSuccessful());
            });

        });

    });

});


