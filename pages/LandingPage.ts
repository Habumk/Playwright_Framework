import { BasePage } from './BasePage.js';
import { Locator, Page } from '@playwright/test';

// ============ TYPES ============
type DynamicEntryTabs = 'vin' | 'licensePlate';
type BasicInfoField = 'vin' | 'licensePlate' | 'mileage' | 'state';
type submitButton = 'startMyOffer' | 'next';

/**
 * LandingPage - Page Object for the Assigned Landing Page + Mileage Entry
 * Contains VIN entry form and mileage entry - both are part of the landing page flow
 */
export class LandingPage extends BasePage {

  // ============ BASIC INFO ENTRY FORM ============
  private readonly dynamicEntryTabLocators: Record<DynamicEntryTabs, Locator>;
  private readonly basicInfoLocators: Record<BasicInfoField, Locator>;
  private readonly submitButtons: Record<submitButton, Locator>;
  private readonly continueButton: Locator;

  constructor(page: Page) {
    super(page);
    // Grouping locators for dynamic access
    this.dynamicEntryTabLocators = {
      vin: page.getByText('VIN', { exact: true }),
      licensePlate: page.getByText('License Plate', { exact: true })
    };

    this.basicInfoLocators = {
      vin: page.getByTestId('vin-entry'),
      licensePlate: page.getByTestId('license-plate-entry'),
      state: page.getByTestId('state-entry'),
      mileage: page.getByTestId('mileage')
    }

    this.submitButtons = {
      startMyOffer: page.getByRole('button', { name: /Start My Offer/i }).first(),
      next: page.getByRole('button', { name: /Next/i })
    }

    this.continueButton = page.getByRole('button', { name: /Continue/i });
  }

  // ============ PAGE METHODS ============

  async navigateToLandingPage(url: string) {
    await this.navigate(url);
  }

  /**
   * Complete landing page entry form based on entryType
   * Handles both VIN and License Plate flows depending on data provided
   */
  async completeLandingEntry(data: {
    entryType: 'vin' | 'licensePlate';
    vinInput?: { vin: string };
    licensePlateInput?: { licensePlate: string; state: string };
    mileage: string;
  }) {
    // Step 1: Select entry type tab and fill corresponding field
    switch (data.entryType) {
      case 'vin':
        if (!data.vinInput?.vin) {
          throw new Error('entryType=vin but vinInput.vin is missing');
        }
        await this.selectDynamicEntryTab('vin');
        await this.fill(this.basicInfoLocators.vin, data.vinInput.vin);
        await this.click(this.submitButtons.startMyOffer);
        break;

      case 'licensePlate':
        if (!data.licensePlateInput?.licensePlate || !data.licensePlateInput?.state) {
          throw new Error('entryType=licensePlate but licensePlateInput.licensePlate or state is missing');
        }
        await this.selectDynamicEntryTab('licensePlate');
        await this.fill(this.basicInfoLocators.licensePlate, data.licensePlateInput.licensePlate);
        await this.selectDropdownOption(this.basicInfoLocators.state, data.licensePlateInput.state);
        await this.click(this.submitButtons.startMyOffer);
        break;
    }

    // Step 2: Fill mileage
    await this.fill(this.basicInfoLocators.mileage, data.mileage);
    await this.click(this.submitButtons.next);

    // Step 3: Check if Continue button appears (invalid mileage scenario)
    if (await this.isVisibleForFlow(this.continueButton)) {
      await this.click(this.continueButton);
    }
  }

  private async selectDynamicEntryTab(tab: DynamicEntryTabs) {
    const tabLocator = this.dynamicEntryTabLocators[tab];
    if (!tabLocator) {
      throw new Error(`Invalid tab selection: ${tab}`);
    }
    await this.click(tabLocator);
  }
}