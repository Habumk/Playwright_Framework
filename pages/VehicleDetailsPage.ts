import { BasePage } from './BasePage.js';
import { Locator, Page } from '@playwright/test';
import LocatorData from "../test-data/locators/vehicleDetails.json" with {type: 'json'}

// ============ TYPES ============
// Hero Section
type HeroSection =
  | 'heroHeaderPage'
  | 'heroHeading'
  | 'heroSubheading'
  | 'heroVehicleInfo'
  | 'heroVehicleDetailsInfo' // Dynammic Locators

// Under the Hood Section
type UnderTheHoodSection =
  | 'underTheHoodHeading'
  | 'underTheHoodCategoryHeading'
  | 'underTheHoodCategoryInfo'
  | 'underTheHoodCheckboxes'

// Equipment Section
type EquipmentSection =
  | 'equipmentHeading'
  | 'equipmentSeeStandard'
  | 'equipmentCategoriesHeadings'
  | 'equipmentCategoriesCheckboxes'

type SeeStandardEquipemnt =
  | 'seeStandardEquipemntHeading'
  | 'seeStandardEquipemntSubheading'
  | 'seeStandardEquipemntDisableCheckboxes' // Dynammic Locators
  | 'seeStandardEquipemntEnableCheckboxes' // Dynammic Locators
  | 'seeStandardEquipemntDoneButton'

// Color Section
type ColorSection =
  | 'colorHeading'
  | 'colorSubheading'
  | 'colorOptions'; // Dynammic Locators

// Modification Section
type ModificationSection =
  | 'modificationKeysQuestion'
  | 'modificationKeysAnswerOptions'  // Dynammic Locators
  | 'modificationHasModsQuestion'
  | 'modificationHasModsExample'
  | 'modificationHasModsAnswerOptions'  // Dynammic Locators
  | 'modificationTheseModsQuestion'
  | 'modificationTheseModsQuestionExplainText'
  | 'modificationTheseModsAnswerOptions';  // Dynammic Locators

type StereoModification =
  | 'stereoHeading'
  | 'stereoQuestions'   // Dynammic Locators
  | 'stereoOptions'  // Dynammic Locators
  | 'stereoDoneButton';

type WheelsAndTiresModification =
  | 'wheelsAndTiresHeading'
  | 'wheelsAndTiresQuestions'   // Dynammic Locators
  | 'wheelsAndTiresOptions'  // Dynammic Locators
  | 'wheelsAndTiresDoneButton';

type SuspensionModification =
  | 'suspensionHeading'
  | 'suspensionQuestions'   // Dynammic Locators
  | 'suspensionOptions'  // Dynammic Locators
  | 'suspensionDoneButton';

type PerformanceModificationsModification =
  | 'performanceModificationsHeading'
  | 'performanceModificationsQuestions'   // Dynammic Locators
  | 'performanceModificationsOptions'  // Dynammic Locators
  | 'performanceModificationsDoneButton';

type ExhaustModification =
  | 'exhaustHeading'
  | 'exhaustQuestions'   // Dynammic Locators
  | 'exhaustOptions'  // Dynammic Locators
  | 'exhaustDoneButton';

/**
 * VehicleDetailsPage - Page Object for Step 3: Vehicle Details
 * Contains color selection and yes/no questions (keys, modifications)
 * Flow determined by test data structure: true = Yes, false = No
 */
export class VehicleDetailsPage extends BasePage {

  // ============ FORM ELEMENTS ============
  // Hero Section
  private readonly heroSectionLocators: Record<HeroSection, Locator>;

  // Under the Hood Section
  private readonly underTheHoodLocators: Record<UnderTheHoodSection, Locator>;

  // Equipment Section
  private readonly equipmentLocators: Record<EquipmentSection, Locator>;

  // See Standard Equipment Section
  private readonly seeStandardEquipmentLocators: Record<SeeStandardEquipemnt, Locator>;

  // Color Section
  private readonly colorLocators: Record<ColorSection, Locator>;

  // Modification Section
  private readonly modificationLocators: Record<ModificationSection, Locator>;

  // Stereo Modification Section
  private readonly stereoLocators: Record<StereoModification, Locator>;

  // Wheels & Tires Modification Section
  private readonly wheelsAndTiresLocators: Record<WheelsAndTiresModification, Locator>;

  // Suspension Modification Section
  private readonly suspensionLocators: Record<SuspensionModification, Locator>;

  // Performance Modifications Section
  private readonly performanceLocators: Record<PerformanceModificationsModification, Locator>;

  // Exhaust Modification Section
  private readonly exhaustLocators: Record<ExhaustModification, Locator>;

  // Happy path locators
  private readonly nextButton: Locator;

  constructor(page: Page) {
    super(page);

    // ============ NEXT BUTTON ============
    this.nextButton = page.getByRole('button', { name: /Next/i });

    // ============ HERO SECTION ============
    this.heroSectionLocators = {
      heroHeaderPage: page.getByTestId('vehicle-details'),
      heroHeading: page.getByRole('heading', { name: 'We Found Your Vehicle!' }),
      heroSubheading: page.getByText(/Please help us by answering a few more questions/i),
      heroVehicleInfo: page.locator('div[class="md:text-2xl font-bold mb-3 text-ico-heading"]'),
      heroVehicleDetailsInfo: page.getByRole('list')
        .filter({ has: page.locator('div[class="flex flex-wrap justify-center items-start gap-4 mt-5"]') }),
    };

    // ============ UNDER THE HOOD ============
    this.underTheHoodLocators = {
      underTheHoodHeading: page.getByRole('heading', { name: /What's Under the Hood\?/i }),
      underTheHoodCategoryHeading: page.locator('TODO'),
      underTheHoodCategoryInfo: page.locator('TODO'),
      underTheHoodCheckboxes: page.locator('TODO'),
    };

    // ============ EQUIPMENT ============
    this.equipmentLocators = {
      equipmentHeading: page.getByText(/^What Equipment Is on Your Vehicle\?$/),
      equipmentSeeStandard: page.getByRole('link', { name: /See standard equipment/i }),
      equipmentCategoriesHeadings: page.locator('TODO'),
      equipmentCategoriesCheckboxes: page.locator('TODO')

    };

    // ============ SEE STANDARD EQUIPMENT ============
    this.seeStandardEquipmentLocators = {
      seeStandardEquipemntHeading: page.getByTestId('-modal-header').locator('div[class="ico-components-heading mb-3"]'),
      seeStandardEquipemntSubheading: page.getByTestId('-modal-header').locator('div[class="mb-3 text-sm"]'),
      seeStandardEquipemntDisableCheckboxes: page.locator('TODO'), // Dynamic
      seeStandardEquipemntEnableCheckboxes: page.locator('TODO'), // Dynamic
      seeStandardEquipemntDoneButton: page.getByRole('button', { name: /Done/i }),
    };

    // ============ COLOR ============
    this.colorLocators = {
      colorHeading: page.getByRole('heading', { name: /Color/i }),
      colorSubheading: page.locator('[data-testid="colorSubheading"]'),
      colorOptions: page.locator('[data-testid="questionsColorInputRoundedButton"]'), // Dynamic
    };

    // ============ MODIFICATION ============
    this.modificationLocators = {
      modificationKeysQuestion: page.getByRole('heading', { name: /Do You Have 2 or More Keys/i }),
      modificationKeysAnswerOptions: page.locator('[data-testid*="twoKeysQuestionButton"]'), // Dynamic
      modificationHasModsQuestion: page.getByRole('heading', { name: /Has Your Vehicle Had Any Modifications/i }),
      modificationHasModsExample: page.getByText('(Example: custom wheels/tires, suspension kit'),
      modificationHasModsAnswerOptions: page.locator('[data-testid*="vehicleModificationsQuestionButton"]'), // Dynamic
      modificationTheseModsQuestion: page.getByText(/Do You Have Any of These Modifications?/i),
      modificationTheseModsQuestionExplainText: page.getByText(/Modifications means anything that was added after/i),
      modificationTheseModsAnswerOptions: page.locator('[data-testid*="modificationQuestionGroup"]'), // Dynamic
    };

    // ============ STEREO ============
    this.stereoLocators = {
      stereoHeading: page.getByRole('heading', { name: /Stereo/i }),
      stereoQuestions: page.locator('[data-testid="questionsStereo"]'), // Dynamic
      stereoOptions: page.locator('[data-testid="questionsStereoInputRoundedButton"], [data-testid="questionsStereoInputCheckBoxToggle"]'), // Dynamic
      stereoDoneButton: page.getByRole('button', { name: /Done/i }),
    };

    // ============ WHEELS & TIRES ============
    this.wheelsAndTiresLocators = {
      wheelsAndTiresHeading: page.getByRole('heading', { name: /Wheels & Tires/i }),
      wheelsAndTiresQuestions: page.locator('[data-testid="questionsWheelsAndTires"]'), // Dynamic
      wheelsAndTiresOptions: page.locator('[data-testid="questionsWheelsAndTiresInputRoundedButton"], [data-testid="questionsWheelsAndTiresInputCheckBoxToggle"]'), // Dynamic
      wheelsAndTiresDoneButton: page.getByRole('button', { name: /Done/i }),
    };

    // ============ SUSPENSION ============
    this.suspensionLocators = {
      suspensionHeading: page.getByRole('heading', { name: /Suspension/i }),
      suspensionQuestions: page.locator('[data-testid="questionsSuspension"]'), // Dynamic
      suspensionOptions: page.locator('[data-testid="questionsSuspensionInputRoundedButton"], [data-testid="questionsSuspensionInputCheckBoxToggle"]'), // Dynamic
      suspensionDoneButton: page.getByRole('button', { name: /Done/i }),
    };

    // ============ PERFORMANCE ============
    this.performanceLocators = {
      performanceModificationsHeading: page.getByRole('heading', { name: /Performance Modifications/i }),
      performanceModificationsQuestions: page.locator('[data-testid="questionsPerformanceModifications"]'), // Dynamic
      performanceModificationsOptions: page.locator('[data-testid="questionsPerformanceModificationsInputRoundedButton"], [data-testid="questionsPerformanceModificationsInputCheckBoxToggle"]'), // Dynamic
      performanceModificationsDoneButton: page.getByRole('button', { name: /Done/i }),
    };

    // ============ EXHAUST ============
    this.exhaustLocators = {
      exhaustHeading: page.getByRole('heading', { name: /Exhaust/i }),
      exhaustQuestions: page.locator('[data-testid="questionsExhaust"]'), // Dynamic
      exhaustOptions: page.locator('[data-testid="questionsExhaustInputRoundedButton"], [data-testid="questionsExhaustInputCheckBoxToggle"]'), // Dynamic
      exhaustDoneButton: page.getByRole('button', { name: /Done/i }),
    };
  }

  // ============ PAGE METHODS ============

  /**
   * Complete vehicle details page based on data provided
   * Handles color selection and yes/no questions
   * Flow determined by test data: true = Yes, false = No
   */
  async completeVehicleDetails(data: {
    color: string;
    keysQuestion: string;
    modificationsQuestion: string;
  }) {

    // Step 1: Select color if available
    const colorData = LocatorData.Color.options.find(c => c.name === data.color);
    if (!colorData) {
      throw new Error('Color "${data.color}" doesnt exist in Json data')
    }

    const colorButton = this.getColorOption(colorData.name);
    if (await this.isVisibleForFlow(colorButton)) {
      await this.click(colorButton)
    }

    // // Step 2: Answer keys question (mandatory)
    const keysQuestionData = LocatorData.KeysQuestion.options.find(c => c.name === data.keysQuestion);
    if (!keysQuestionData) {
      throw new Error('Keys Question "${data.keysQuestion}" doesnt exist in Json data')
    }

    const keyQuestionAnswerButton = this.getKeysQuestionOption(keysQuestionData.name)
    await this.click(keyQuestionAnswerButton);

    // // Step 3: Answer modifications question (may be conditional)
    const modificationQuestionData = LocatorData.ModificationQuestion.options.find(c => c.name === data.modificationsQuestion);
    if (!modificationQuestionData) {
      throw new Error('Modification Question "${data.modificationsQuestion}" doesnt exist in Json data')
    }

    const modificationQuestionAnswerButton = this.getModificationQuestionOption(modificationQuestionData.name)
    if (await this.isVisibleForFlow(modificationQuestionAnswerButton)) {
      await this.click(modificationQuestionAnswerButton)
    }

    // Step 4: Click Next
    await this.click(this.nextButton);
  }

  /**
   * get locator depends on data json/ parameter
   * @param colorName Color name: (For example: "Black", "White", "Red")
   */
  private getColorOption(colorName: string): Locator {
    return this.page.getByRole('button', { name: colorName });
  }

  private getKeysQuestionOption(answer: string): Locator {
    return this.page.locator('[data-testid*="twoKeysQuestionButton"]').filter({
      has: this.page.getByRole('radio', { name: answer })
    });
  }

  private getModificationQuestionOption(answer: string): Locator {
    return this.page.locator('[data-testid*="vehicleModificationsQuestionButton"]').filter({
      has: this.page.getByRole('radio', { name: answer })
    });
  }

  private getVehicleInfoOption(label: string): Locator {
    return this.page.getByRole('listitem').filter({
      has: this.page.getByText(label, { exact: true })
    });
  }

  private getSeeStandardEquipmentUnlockedCheckbox(name: string): Locator {
    const baseLocator = this.page.locator('[data-testid="-modal-main"] .input-checkbox-toggle');
    return baseLocator.filter({
      has: this.page.locator('[data-testid="title-text"]', { hasText: name }),
      hasNot: this.page.locator('icon-lock')
    });
  }

  private getSeeStandardEquipmentLockCheckbox(name: string): Locator {
    const baseLocator = this.page.locator('[data-testid="-modal-main"] .input-checkbox-toggle');
    return baseLocator
      .filter({
        has: this.page.locator('[data-testid="title-text"]', { hasText: name })
      })
      .filter({
        has: this.page.locator('icon-lock')
      })
  }

  private getEquipmentCategoryHeading(name: string): Locator {
    return this.page.locator('div.vehicle-equipment__subheader').filter({
      has: this.page.getByText(name, { exact: true })
    });
  }

  private getEquipmentCheckbox(optionName: string): Locator {
    return this.page.locator('.input-checkbox-toggle').filter({
      has: this.page.locator('[data-testid="title-text"]', { hasText: optionName })
    });
  }

  private getModificationSquareButton(optionName: string): Locator {
    return this.page.locator('input-square-button').filter({
      has: this.page.locator('.input-square-button-label', { hasText: optionName })
    });
  }
}

