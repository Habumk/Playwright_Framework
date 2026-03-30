import { BasePage } from './BasePage.js';
import { Locator, Page } from '@playwright/test';

// ============ TYPES ============
type OfferOutcome = 'eligible' | 'furtherReview' | 'inspectionRequired' | 'ineligible';

/**
 * OfferCertificatePage - Page Object for Offer Certificate Outcomes
 * Handles eligible, further review, inspection required, and ineligible outcomes
 */
export class OfferCertificatePage extends BasePage {

  // ============ OUTCOME LOCATORS ============
  private readonly outcomeLocators: Record<OfferOutcome, Locator>;

  constructor(page: Page) {
    super(page);

    // Map each outcome to its corresponding locator
    this.outcomeLocators = {
      eligible: page.getByText(/Congratulations/i),
      furtherReview: page.getByText(/Further Review/i),
      inspectionRequired: page.getByText(/Inspection Required/i),
      ineligible: page.getByText(/Unfortunately/i)
    };
  }

  // ============ PAGE METHODS ============

  async verifyHappyCaseIsSuccessful(): Promise<boolean> {
    return await this.verifyOfferOutcome('eligible');
  }

  async verifyOfferOutcome(expectedOutcome: OfferOutcome): Promise<boolean> {
    const outcomeLocator = this.getOutcomeLocator(expectedOutcome);
    return await this.isVisible(outcomeLocator);
  }

  private getOutcomeLocator(outcome: OfferOutcome): Locator {
    return this.outcomeLocators[outcome];
  }
}

