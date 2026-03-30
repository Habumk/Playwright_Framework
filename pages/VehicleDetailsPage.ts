import { BasePage } from './BasePage.js';
import { Locator, Page } from '@playwright/test';

// ============ TYPES ============
type Color = 'Black' | 'White' | 'Gray'; // Add more colors as needed
type keysQuestionOption = 'yes' | 'no';
type modificationsQuestionOption = 'yes' | 'no';

/**
 * VehicleDetailsPage - Page Object for Step 3: Vehicle Details
 * Contains color selection and yes/no questions (keys, modifications)
 * Flow determined by test data structure: true = Yes, false = No
 */
export class VehicleDetailsPage extends BasePage {

  // ============ FORM ELEMENTS ============
  private readonly colors: Record<Color, Locator>;
  private readonly nextButton: Locator;
  
  // Question buttons - Keys question
  private readonly keysQuestionOptions: Record<keysQuestionOption, Locator>;
  
  // Question buttons - Modifications question
  private readonly modificationsQuestionOptions: Record<modificationsQuestionOption, Locator>;

  constructor(page: Page) {
    super(page);

    // ============ COLOR BUTTONS ============
    this.colors = {
      Black: page.getByRole('button', { name: /Black/i }),
      White: page.getByRole('button', { name: /White/i }),
      Gray: page.getByRole('button', { name: /Gray/i }),
      // Add more colors as needed
    };

    // ============ KEYS QUESTION BUTTONS ============
    // "Do You Have 2 or More Keys or Keyless Remotes?"
    this.keysQuestionOptions = {
      yes: page.locator('[data-testid*="twoKeysQuestionButton"][data-testid$="-true"]').first(),
      no: page.locator('[data-testid*="twoKeysQuestionButton"][data-testid$="-false"]').first(),
    };
    // ============ MODIFICATIONS QUESTION BUTTONS ============
    // "Has Your Vehicle Had Any Modifications?"
    this.modificationsQuestionOptions = {
      yes: page.locator('[data-testid*="vehicleModificationsQuestionButton"][data-testid$="-true"]').first(),
      no: page.locator('[data-testid*="vehicleModificationsQuestionButton"][data-testid$="-false"]').first(),
    };
    // ============ NEXT BUTTON ============
    this.nextButton = page.getByRole('button', { name: /Next/i });
  }

  // ============ PAGE METHODS ============

  /**
   * Complete vehicle details page based on data provided
   * Handles color selection and yes/no questions
   * Flow determined by test data: true = Yes, false = No
   */
  async completeVehicleDetails(data: {
    color: string;
    keysQuestion: boolean;              // true = Yes, false = No
    modificationsQuestion: boolean;     // true = Yes, false = No
  }) {
    // Step 1: Select color if available
    const colorKey = data.color as Color;
    if (await this.isVisibleForFlow(this.colors[colorKey])) {
      await this.click(this.colors[colorKey]);
    }

    // Step 2: Answer keys question (mandatory)
    const keysButton = data.keysQuestion ? this.keysQuestionOptions.yes : this.keysQuestionOptions.no;
    await this.click(keysButton);

    // Step 3: Answer modifications question (may be conditional)
    const modsButton = data.modificationsQuestion ? this.modificationsQuestionOptions.yes : this.modificationsQuestionOptions.no;
    
    // Check if modifications question is visible before clicking
    if (await this.isVisibleForFlow(modsButton)) {
      await this.click(modsButton);
    }

    // Step 4: Click Next
    await this.click(this.nextButton);
  }
}

