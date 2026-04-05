import { BasePage } from './BasePage.js';
import { Locator, Page } from '@playwright/test';

// ============ SECTION TYPES ============

// HEADER
type KbbHeader = 'globalHeader' | 'kbbLogo' | 'kbbLogoSecond';

// HERO SECTION
type HeroSection = 'kbbSubLogo' | 'heroHeading' | 'heroSubheading';

// DEALER INFO SECTION
type DealerInfoSection = 'dealerLabel' | 'dealerName' | 'dealerPhone' | 'mainImage';

// DYNAMIC ENTRY FORM
// Dynamic Default Section
// Note: Will update creating type follow Section insteed later
type DynamicEntryTabs = 'vinTab' | 'licensePlateTab' | 'makeModelTab';
type WhyEnterMyVIN = 'whyEnterMyVINHeading' | 'whyEnterMyVINSubheading' | 'whyEnterMyVINImage';
type DynamicEntrySecondaryButton = 'whereIsMyVin' | 'haveExistingOffer';

type DynamicInputFields = 'vinInput' | 'licensePlateInput' | 'stateInput' | 'makeModelInput' | 'mileageInput';
type DynamicInputPlaceholders = 'vinPlaceholder' | 'licensePlatePlaceholder' | 'statePlaceholder' | 'makeModelPlaceholder' | 'mileagePlaceholder';
type SubmitButton = 'startMyOffer' | 'next' | 'continue' | 'changeVehicle';
type DynamicEntryErrorField = 'vinError' | "vinErrorWrongVIN" | 'licensePlateError' | 'makeModelError' | 'mileageError' | 'mileageErrorLessThanExpected' | "mileageErrorHigherThanExpected";
type MakeModelFlowText = 'makeModelExample';

// Where is my VIN modal
type WhereIsVINFields = 'whereIsVINHeading' | 'whereIsVINDescription' | 'whereIsVINImage' | 'whereIsVINCloseButton';

// Have Existing Offer flow
type HaveExistingOfferFields = 'haveExistingOfferHeading1' | 'haveExistingOfferHeading2' | 'haveExistingOfferSubheading1' | 'haveExistingOfferSubheading2' | 'emailInput' | 'verificationCodeInput' | 'sendCodeButton' | 'accessMyOfferButton' | 'resendCodeButton' | 'startANewOfferButton' | 'didntReceiveEmailText';
type HaveExistingOfferInputPlaceholder = 'emailInputPlaceholder' | 'verificationCodeInputPlaceholder';

// Legal Disclaimer Section
type LegalDisclaimerSection = 'legalDisclaimerHeading' | 'legalDisclaimerTermsLink';

// STEP BY STEP SECTION
type StepByStepSection = 'stepByStepHeading' | 'stepByStepSubheading' | 'step1Image' | 'step1Title' | 'step1Description' | 'step2Image' | 'step2Title' | 'step2Description' | 'step3Image' | 'step3Title' | 'step3Description' | 'startMyOfferButton2';

// FAQ SECTION
type FAQSection = 'faqHeading' | 'myInstantCashOffer' | 'myCar' | 'droppingOff' | 'contactUs' | 'startMyOfferButton3';

// ===== TEXT/HEADING TYPES =====
type FooterSection = 'globalFooter' | 'footerHeading' | 'workingHours' | 'phoneNumber' | 'emailAddress' | 'faqLink' | 'footerDisclaimer' | 'footerTermsLink';

/**
 * LandingPage - Page Object for the Assigned Landing Page + Mileage Entry
 * Contains VIN entry form and mileage entry - both are part of the landing page flow
 */
export class LandingPage extends BasePage {

  // ===== HEADER SECTION =====
  private readonly headerLocators: Record<KbbHeader, Locator>;

  // ===== HERO SECTION =====
  private readonly heroSectionLocators: Record<HeroSection, Locator>;

  // ===== DEALER INFO SECTION =====
  private readonly dealerInfoSectionLocators: Record<DealerInfoSection, Locator>;

  // ===== DYNAMIC ENTRY FORM =====
  private readonly dynamicEntryTabLocators: Record<DynamicEntryTabs, Locator>;
  private readonly dynamicInputLocators: Record<DynamicInputFields, Locator>;
  private readonly dynamicInputPlaceholderLocators: Record<DynamicInputPlaceholders, Locator>;
  private readonly submitButtons: Record<SubmitButton, Locator>;
  private readonly dynamicEntryErrorMessages: Record<DynamicEntryErrorField, Locator>;
  private readonly dynamicEntrySecondaryButtons: Record<DynamicEntrySecondaryButton, Locator>;
  private readonly makeModelFlowTexts: Record<MakeModelFlowText, Locator>;

  // ===== WHERE IS MY VIN MODAL =====
  private readonly whereIsVinLocators: Record<WhereIsVINFields, Locator>;

  // ===== HAVE EXISTING OFFER SECTION =====
  private readonly haveExistingOfferLocators: Record<HaveExistingOfferFields, Locator>;
  private readonly haveExistingOfferInputPlaceholders: Record<HaveExistingOfferInputPlaceholder, Locator>;

  // ===== WHY ENTER MY VIN SECTION =====
  private readonly whyEnterMyVinLocators: Record<WhyEnterMyVIN, Locator>;

  // ===== LEGAL DISCLAIMER SECTION =====
  private readonly legalDisclaimerSectionLocators: Record<LegalDisclaimerSection, Locator>;

  // ===== STEP BY STEP SECTION =====
  private readonly stepByStepLocators: Record<StepByStepSection, Locator>;

  // ===== FAQ SECTION =====
  private readonly faqSectionLocators: Record<FAQSection, Locator>;

  // ===== FOOTER SECTION =====
  private readonly footerSectionLocators: Record<FooterSection, Locator>;

  constructor(page: Page) {
    super(page);

    // ===== HEADER SECTION =====
    this.headerLocators = {
      globalHeader: page.locator('#globalHeader'),
      kbbLogo: page.locator("//img[@alt='Kelley Blue Book' and @class='css-3kx14c e1gqnkm61']"),
      kbbLogoSecond: page.locator("//img[@src='/instant-cash-offer/KBBLogoTypeLockup.svg']")
    };

    // ===== HERO SECTION =====
    this.heroSectionLocators = {
      kbbSubLogo: page.locator("//div[@class='w-48 h-14 flex items-center landing-assigned-logo-background landing-assigned-logo-background--visibility']"),
      heroHeading: page.getByTestId("ci-heading"),
      heroSubheading: page.getByTestId("ci-sub-heading")
    };

    // ===== DEALER INFO SECTION =====
    this.dealerInfoSectionLocators = {
      dealerLabel: page.getByText('Proud Participating Dealer:'),
      dealerName: page.getByText('ALASKA 2'),
      dealerPhone: page.getByText('555-555-5785'),
      mainImage: page.getByRole('img', { name: 'dealer-check' })
    };

    // ===== DYNAMIC ENTRY FORM =====
    this.dynamicEntryTabLocators = {
      vinTab: page.getByTestId('bi-tab-VIN'),
      licensePlateTab: page.getByTestId('bi-tab-LicensePlate'),
      makeModelTab: page.getByTestId('bi-tab-MakeModel')
    };

    this.dynamicInputLocators = {
      vinInput: page.getByTestId('vin-entry'),
      licensePlateInput: page.getByTestId('license-plate-entry'),
      stateInput: page.getByTestId('state-entry'),
      mileageInput: page.getByTestId('mileage'),
      makeModelInput: page.getByTestId('ymm-model')
    };

    this.dynamicInputPlaceholderLocators = {
      vinPlaceholder: page.getByText(/^Enter the 17-digit VIN$/),
      licensePlatePlaceholder: page.getByText(/^Enter License Plate$/),
      statePlaceholder: page.getByText(/^State$/),
      makeModelPlaceholder: page.getByText(/^Enter Year Make and Model$/),
      mileagePlaceholder: page.getByText(/^Mileage$/)
    };

    this.submitButtons = {
      startMyOffer: page.getByTestId('bi-btn-start-my-offer'),
      next: page.getByRole('button', { name: /^Next$/i }),
      continue: page.getByRole('button', { name: /^Continue$/i }),
      changeVehicle: page.getByRole('link', { name: /Change Vehicle/i })
    };

    this.dynamicEntryErrorMessages = {
      vinError: page.getByText(/A VIN must contain exactly 17 characters./i),
      vinErrorWrongVIN: page.getByText(/We couldn't find that VIN. Please re-enter it./i),
      licensePlateError: page.getByText(/Enter your License Plate and State./i),
      makeModelError: page.getByText(/Based on information provided, this vehicle is ineligible for an Offer./i),
      mileageError: page.getByText(/Please enter your mileage./i),
      mileageErrorLessThanExpected: page.getByText(/The entered mileage is less than what we have on record. Please confirm before continuing./i),
      mileageErrorHigherThanExpected: page.getByText(/The entered mileage is higher than expected. Please confirm before continuing./i)
    };

    this.dynamicEntrySecondaryButtons = {
      whereIsMyVin: page.getByTestId('bi-btn-where-is-my-vin'),
      haveExistingOffer: page.getByRole('link', { name: /Have an existing Offer/i })
    };

    this.makeModelFlowTexts = {
      makeModelExample: page.getByText(/Ex: 2019 Honda Accord EX-L Sedan 4D/i)
    };

    // ===== WHERE IS MY VIN MODAL =====
    this.whereIsVinLocators = {
      whereIsVINHeading: page.getByTestId("wmv-modal-header"),
      whereIsVINDescription: page.getByText(/The Vehicle Identification Number \(VIN\) always has exactly 17 characters/i),
      whereIsVINImage: page.locator("svg[viewBox='0 0 403.582 513.321']"),
      whereIsVINCloseButton: page.getByTestId('wmv-modal-close-button')
    };

    // ===== HAVE EXISTING OFFER SECTION =====
    this.haveExistingOfferLocators = {
      haveExistingOfferHeading1: page.getByRole('heading', { name: /Quick check! Enter email to access your Offer/i }),
      haveExistingOfferHeading2: page.getByRole('heading', { name: /A verification code was sent to your email/i }),
      haveExistingOfferSubheading1: page.getByText(/Enter your email address and/i),
      haveExistingOfferSubheading2: page.getByText(/We.ve sent a code to/i),
      emailInput: page.locator('input[class="peer input-text-box__input input-text-box__input--default"][type="email"]'),
      verificationCodeInput: page.locator('input[class="peer input-text-box__input input-text-box__input--default"][type="text"]'),
      sendCodeButton: page.getByRole('button', { name: /Send Code/i }),
      accessMyOfferButton: page.getByRole('button', { name: /Access My Offer/i }),
      resendCodeButton: page.getByRole('link', { name: /Resend Code/i }),
      didntReceiveEmailText: page.getByText(/Didn't receive the email\?/i),
      startANewOfferButton: page.getByRole('link', { name: /Start a New Offer/i })
    };

    this.haveExistingOfferInputPlaceholders = {
      emailInputPlaceholder: page.getByText(/^Email$/),
      verificationCodeInputPlaceholder: page.getByText(/^Verification Code$/)
    };

    // ===== WHY ENTER MY VIN SECTION =====
    this.whyEnterMyVinLocators = {
      whyEnterMyVINHeading: page.getByText(/Why Enter My VIN/i),
      whyEnterMyVINSubheading: page.getByText(/Unlock your car's style, equipment and more/i),
      whyEnterMyVINImage: page.getByRole('img', { name: 'why-vin' })
    };

    // ===== LEGAL DISCLAIMER SECTION =====
    this.legalDisclaimerSectionLocators = {
      legalDisclaimerHeading: page.getByText(/\*For limitations/i),
      legalDisclaimerTermsLink: page.getByRole('link', { name: /Program Terms and Conditions/i }).first()
    };

    // ===== STEP BY STEP SECTION =====
    this.stepByStepLocators = {
      stepByStepHeading: page.getByRole('heading', { name: /Turn Your Vehicle Into Cash the Easy Way/i }),
      stepByStepSubheading: page.getByRole('heading', { name: /Your no-obligation Offer is minutes away/i }),
      step1Image: page.getByRole('img', { name: 'man-with-check' }),
      step1Title: page.getByText(/We’ll Make You an Offer/i),
      step1Description: page.getByText(/With your free, no-obligation Offer/i),
      step2Image: page.getByRole('img', { name: 'car-at-dealer' }),
      step2Title: page.getByText(/Bring in Your Car and Offer/i),
      step2Description: page.getByText(/They’ll verify the Offer/i),
      step3Image: page.getByRole('img', { name: 'car-and-money' }),
      step3Title: page.getByText(/Decide to Get Paid or Trade/i),
      step3Description: page.getByText(/If you’re looking for that next car/i),
      startMyOfferButton2: page.getByTestId('bi-btn-step-by-step-start-my-offer')
    };

    // ===== FAQ SECTION =====
    this.faqSectionLocators = {
      faqHeading: page.getByRole('heading', { name: /Frequently Asked Questions/i }),
      myInstantCashOffer: page.locator('div').filter({ hasText: /^My Instant Cash Offer$/ }).first(),
      myCar: page.locator('div').filter({ hasText: /^My Car$/ }).first(),
      droppingOff: page.locator('div').filter({ hasText: /^Dropping Off My Car$/ }).first(),
      contactUs: page.locator('div').filter({ hasText: /^Contact Us$/ }).first(),
      startMyOfferButton3: page.getByTestId('bi-btn-faq-start-my-offer')
    };

    // ===== FOOTER SECTION =====
    this.footerSectionLocators = {
      globalFooter: page.locator('//div[@class="relative shadow-infinite shadow-clrs-off-white"]'),
      footerHeading: page.getByRole('heading', { name: /How Can We Help/i }),
      workingHours: page.getByText('Mon - Fri: 8 a.m. - 8 p.m. ET'),
      phoneNumber: page.locator('div').filter({ hasText: /^\(855\) 269-2886$/ }),
      emailAddress: page.locator('div').filter({ hasText: /^InstantCashOffer@KBB\.com$/ }),
      faqLink: page.getByRole('link', { name: /Frequently Asked Questions/i }),
      footerDisclaimer: page.getByTestId("ci-legal-text").getByText(/\*Not all vehicles are eligible for an Instant Cash Offer/i),
      footerTermsLink: page.getByRole('link', { name: /Program Terms and Conditions/i }).nth(1)
    };
  }

  // ============ PAGE METHODS ============

  async navigateToLandingPage() {
    await this.navigate("/instant-cash-offer/W/63261673/43A6F9B8-DB6C-48C0-A360-F658B2176E3E/");
  }

  /**
   * Complete landing page entry form based on entryType
   * Handles both VIN and License Plate flows depending on data provided
   */
  async completeLandingEntry(data: {
    entryType: DynamicEntryTabs;
    vinInput?: { vin: string };
    licensePlateInput?: { licensePlate: string; state: string };
    mileage: string;
  }) {
    // Step 1: Select entry type tab and fill corresponding field
    switch (data.entryType) {
      case 'vinTab':
        if (!data.vinInput?.vin) {
          throw new Error('entryType=vin but vinInput.vin is missing');
        }
        await this.selectDynamicEntryTab('vinTab');
        await this.fill(this.dynamicInputLocators.vinInput, data.vinInput.vin);
        await this.click(this.submitButtons.startMyOffer);
        break;

      case 'licensePlateTab':
        if (!data.licensePlateInput?.licensePlate || !data.licensePlateInput?.state) {
          throw new Error('entryType=licensePlate but licensePlateInput.licensePlate or state is missing');
        }
        await this.selectDynamicEntryTab('licensePlateTab');
        await this.fill(this.dynamicInputLocators.licensePlateInput, data.licensePlateInput.licensePlate);
        await this.selectDropdownOption(this.dynamicInputLocators.stateInput, data.licensePlateInput.state);
        await this.click(this.submitButtons.startMyOffer);
        break;
    }

    // Step 2: Fill mileage
    await this.fill(this.dynamicInputLocators.mileageInput, data.mileage);
    await this.click(this.submitButtons.next);

    // Step 3: Check if Continue button appears (unexpected mileage scenario)
    if (await this.isVisibleForFlow(this.submitButtons.continue)) {
      await this.click(this.submitButtons.continue);
    }
  }

  private async selectDynamicEntryTab(tab: DynamicEntryTabs) {
    const tabLocator = this.dynamicEntryTabLocators[tab];
    if (!tabLocator) {
      throw new Error(`Invalid tab selection: ${tab}`);
    }
    await this.click(tabLocator);
  }

  // ============ UI VERIFICATION METHODS ============
  private getAllLocators(): Record<string, Locator> {
    return {
      ...this.headerLocators,
      ...this.heroSectionLocators,
      ...this.dealerInfoSectionLocators,
      ...this.dynamicEntryTabLocators,
      ...this.dynamicInputLocators,
      ...this.dynamicInputPlaceholderLocators,
      ...this.submitButtons,
      ...this.dynamicEntryErrorMessages,
      ...this.dynamicEntrySecondaryButtons,
      ...this.makeModelFlowTexts,
      ...this.whereIsVinLocators,
      ...this.haveExistingOfferLocators,
      ...this.haveExistingOfferInputPlaceholders,
      ...this.whyEnterMyVinLocators,
      ...this.legalDisclaimerSectionLocators,
      ...this.stepByStepLocators,
      ...this.faqSectionLocators,
      ...this.footerSectionLocators
    };
  }

  async assertSection(sectionData: any) {
    const allLocators = this.getAllLocators();
    const flow1 = sectionData._flow1;
    const flow2 = sectionData._flow2;


    // ===== ASSERT =====
    for (const key in sectionData) {
      if (key.startsWith('_flow1')) {
        // ===== HANDLE FLOW (TRIGGER) =====
        if (flow1?.trigger) {
          await this.handleTrigger(flow1, allLocators);
        }
        continue;
      }

      if (key.startsWith('_flow2')) {
        if (flow2?.trigger) {
          await this.handleTrigger(flow2, allLocators);
        }
        continue;
      }
      const config = sectionData[key];
      const locator = allLocators[key];

      if (!locator) {
        console.warn(`!!! Locator not found for key: ${key}`);
        continue;
      }

      // check error message
      if (config.errorTrigger) {
        const triggerKey = config.errorTrigger;
        const triggerLocator = allLocators[triggerKey];
        if (!triggerLocator) {
          console.warn(`!!! Error trigger locator not found for key: ${triggerKey}`);
          return;
        }
        await this.click(triggerLocator);
      }

      // visible
      if (config.visible !== undefined) {
        if (config.visible) {
          await this.expectVisible(locator);
        } else {
          await this.expectHidden(locator);
        }
      }

      // text
      if (config.text) {
        await this.expectContainText(locator, config.text);
      }
    }
  }

  private async handleTrigger(flow: any, allLocators: Record<string, Locator>) {
    const triggerLocator = allLocators[flow.trigger];

    if (!triggerLocator) {
      throw new Error(`Trigger locator not found: ${flow.trigger}`);
    }
    // ===== SPECIAL CASE: START OFFER FLOW =====
    if (flow.trigger === 'startMyOffer') {
      // fill VIN BEFORE clicking Start My Offer if VIN data is provided in test data
      if (flow.vin) {
        await this.fill(this.dynamicInputLocators.vinInput, flow.vin);
      }
      await this.click(triggerLocator);
      return;
    }

    if (flow.trigger === 'sendCodeButton') {
      // fill Email BEFORE clicking Send Code if email data is provided in test data
      if (flow.email) {
        await this.type(this.haveExistingOfferLocators.emailInput, flow.email);
      }
      await this.click(triggerLocator);
      return;
    }
    // Trigger the action
    await this.click(triggerLocator);
  }

  // async assertDynamicEntrySection(sectionData: any) {
  //   await this.assertSection(sectionData);
  // }

  // async assertMileageEntrySection(sectionData: any) {
  //   await this.assertSection(sectionData);
  // }

  // async assertHaveExistingOfferSection(sectionData: any) {
  //   await this.assertSection(sectionData);
  // }

  async validateFieldFromData(data: any) {
    const allLocators = this.getAllLocators();

    // ===== FLOW =====
    if (data._flow) {
      await this.handleTrigger(data._flow, allLocators);
    }

    const field = allLocators[data.field];
    const disable = data.disable;
    const submitButton = allLocators[data.submit];
    const errorLocator = data.error ? allLocators[data.error] : undefined;

    if (!field || !submitButton) {
      throw new Error(`Missing locator: ${data.field} or ${data.submit}`);
    }

    // ===== FILL MAIN FIELD =====
    await field.fill('');
    if (data.value !== undefined) {
      await field.fill(data.value);
    }

    // ===== HANDLE EXTRA FIELDS (Ex: stateInput) =====
    if (data.extraFields) {
      for (const key in data.extraFields) {
        const extraLocator = allLocators[key];
        const value = data.extraFields[key];

        if (!extraLocator) continue;

        await this.selectDropdownOption(extraLocator, value);
      }
    }

    if (disable !== undefined) {
      return;
    }
    else {
      // ===== SUBMIT =====
      await this.click(submitButton);
    }

    // ===== ASSERT =====
    if (data.shouldPass) {
      // tuỳ flow → ví dụ check sang mileage hoặc next step
      return;
    }

    if (errorLocator && data.expectedError) {
      await this.expectVisible(errorLocator);
      await this.expectContainText(errorLocator, data.expectedError);
    }
  }
}