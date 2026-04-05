import { BasePage } from './BasePage.js';
import { Locator, Page } from '@playwright/test';

// ============ TYPES ============
// Hero Section
type HeroSection =
  | 'heroHeaderPage'
  | 'heroHeading'
  | 'heroSubheading'
  | 'heroVehicleInfo'
  | 'heroVehicleEngineInfo'
  | 'heroVehicleTrasmissionInfo';

// Under the Hood Section
type UnderTheHoodSection =
  | 'underTheHoodHeading'
  | 'underTheHoodDrivetrain'
  | 'underTheHoodDrivetrainFwd'
  | 'underTheHoodDrivetrainAwd'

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

    // ============ HERO SECTION ============
    this.heroSectionLocators = {
      heroHeaderPage: page.getByTestId('vehicle-details'),
      heroHeading: page.getByRole('heading', { name: 'We Found Your Vehicle!' }),
      heroSubheading: page.getByText(/Please help us by answering a few more questions about your car./i),
      heroVehicleInfo: page.getByText(/2025 Acura ADX Sport Utility 4D/i),
      heroVehicleEngineInfo: page.locator('//div[@role="listitem"][.//span[text()="Engine:"]]'),
      heroVehicleTrasmissionInfo: page.locator('//div[@role="listitem"][.//span[text()="Transmission:"]]')
    };

    // ============ UNDER THE HOOD ============
    this.underTheHoodLocators = {
      underTheHoodHeading: page.getByRole('heading', { name: /What's Under the Hood\?/i }),
      underTheHoodDrivetrain: page.getByText(/^Drivetrain$/),
      underTheHoodDrivetrainFwd: page.locator('#12658632'),
      underTheHoodDrivetrainAwd: page.locator('#12658633'),
    };

    // ============ EQUIPMENT ============
    this.equipmentLocators = {
      equipmentHeading: page.getByText(/^What Equipment Is on Your Vehicle\?$/),
      equipmentSeeStandard: page.getByRole('link', { name: /See standard equipment/i }),
      equipmentCategoriesHeadings: page.locator('page.locator("div.vehicle-equipment__subheader")'),
      equipmentCategoriesCheckboxes: page.locator('')
      
    };

    // ============ SEE STANDARD EQUIPMENT ============
    this.seeStandardEquipmentLocators = {
      seeStandardEquipemntHeading: page.getByRole('heading', { name: /Standard Equipment/i }),
      seeStandardEquipemntSubheading: page.locator('[data-testid="seeStandardEquipemntSubheading"]'),
      seeStandardEquipemntDisableCheckboxes: page.locator('[data-testid="seeStandardEquipemntDisableCheckboxes"]'), // Dynamic
      seeStandardEquipemntEnableCheckboxes: page.locator('[data-testid="seeStandardEquipemntEnableCheckboxes"]'), // Dynamic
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
      modificationHasModsExample: page.locator('[data-testid="modificationHasModsExample"]'),
      modificationHasModsAnswerOptions: page.locator('[data-testid*="vehicleModificationsQuestionButton"]'), // Dynamic
      modificationTheseModsQuestion: page.getByRole('heading', { name: /Which Modifications/i }),
      modificationTheseModsAnswerOptions: page.locator('[data-testid="modificationTheseModsAnswerOptions"]'), // Dynamic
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

