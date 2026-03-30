import { BasePage } from './BasePage.js';
import { Locator, Page } from '@playwright/test';

// ============ TYPES ============
type FrontHotspots = 'hood' | 'grille' | 'bumper' | 'moldingTrim';
type HoodDamageOption = 'minorScratches' | 'majorScratches' | 'minorDent';

/**
 * VehicleConditionPage - Page Object for Step 5: Vehicle Condition
 * Contains exterior, interior, and mechanical condition assessment
 */
export class VehicleConditionPage extends BasePage {

  // ============ Front HOTSPOT ============
  private readonly frontHotspots: Record<FrontHotspots, Locator>;

  // ============ Hood HOTSPOT MODAL ============
  private readonly hoodDingsInput: Locator;
  private readonly hoodDamageCheckboxes: Record<HoodDamageOption, Locator>;
  private readonly doneButton: Locator;

  // ============ NAVIGATION ============
  private readonly nextButton: Locator;

  constructor(page: Page) {
    super(page);

    // Exterior Tab
    // Front Hotspots
    this.frontHotspots = {
      hood: page.getByTestId('vehicle-front-tp-hood'),
      grille: page.getByTestId('vehicle-grille-tp-grille'),
      bumper: page.getByTestId('vehicle-bumper-tp-bumper'),
      moldingTrim: page.getByTestId('vehicle-moldingtrim-tp-moldingtrim'),
    };

    // Hood Hotspot Modal
    this.hoodDingsInput = page.getByPlaceholder('Enter Quantity (Up to 10)');
    this.hoodDamageCheckboxes = {
      minorScratches: page.getByTestId('questionsHoodInputCheckBoxToggle').nth(0),
      majorScratches: page.getByTestId('questionsHoodInputCheckBoxToggle').nth(1),
      minorDent: page.getByTestId('questionsHoodInputCheckBoxToggle').nth(2),
    };
    this.doneButton = page.getByRole('button', { name: /Done/i });

    // Navigation
    this.nextButton = page.getByRole('button', { name: /Next/i });
  }

  // ============ PAGE METHODS ============

  async completeHoodHotspot(data: {
    options: HoodDamageOption[],
    dings: number
  }) {
    await this.waitForNetworkIdle();
    await this.clickHotspot('hood');
    await this.fill(this.hoodDingsInput, data.dings.toString());
    await this.checkHoodDamageCheckboxes(data.options);
    await this.click(this.doneButton);
    await this.click(this.nextButton);
  }

  private async checkHoodDamageCheckboxes(options: HoodDamageOption[]) {
    for (const option of options) {
      const checkbox = this.hoodDamageCheckboxes[option];
      if (!checkbox) {
        throw new Error(`Invalid hood damage option: ${option}`);
      }
      await this.click(checkbox);
    }
  }

  private async clickHotspot(hotspots: FrontHotspots) {
    switch (hotspots) {
      case 'hood':
        await this.click(this.frontHotspots.hood);
        break;
      case 'grille':
        await this.click(this.frontHotspots.grille);
        break;
      case 'bumper':
        await this.click(this.frontHotspots.bumper);
        break;
      case 'moldingTrim':
        await this.click(this.frontHotspots.moldingTrim);
        break;
      default:
        throw new Error(`Unknown condition part: ${hotspots}`);
    }
  }
}
