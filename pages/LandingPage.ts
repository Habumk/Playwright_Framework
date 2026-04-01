import { BasePage } from './BasePage.js';
import { Locator, Page } from '@playwright/test';

// ============ SECTION TYPES ============

// HEADER
type KbbHeader = 'globalHeader' | 'kbbLogo' | 'kbbLogoSecond';

// HERO SECTION
type HeroSection = 'kbbSubLogo' | 'heading' | 'subheading';

// DEALER INFO SECTION
type DealerInfoSection = 'dealerLabel' | 'dealerName' | 'dealerPhone' | 'mainImage';

// DYNAMIC ENTRY FORM
// Dynamic Default Section
// Note: Will update creating type follow Section insteed later
type DynamicEntryTabs = 'vin' | 'licensePlate' | 'makeModel';
type WhyEnterMyVIN = 'heading' | 'subheading' | 'image';
type DynamicEntrySecondaryButton = 'whereIsMyVin' | 'haveExistingOffer';

type DynamicInputFields = 'vin' | 'licensePlate' | 'state' | 'makeModel' | 'mileage';
type DynamicInputPlaceholders = 'vin' | 'licensePlate' | 'state' | 'makeModel' | 'mileage';
type SubmitButton = 'startMyOffer' | 'next' | 'continue' | 'changeVehicle';
type DynamicEntryErrorField = 'vin' | 'licensePlate' | 'makeModel' | 'mileage'
type MakeModelFlowText = 'makeModelExample';

// Where is my VIN modal
type WhereIsVINFields = 'heading' | 'description' | 'image' | 'closeButton';

// Have Existing Offer flow
type HaveExistingOfferFields = 'heading1' | 'heading2' | 'subheading1' | 'subheading2' | 'emailInput' | 'verificationCodeInput' | 'sendCodeButton' | 'accessMyOfferButton' | 'resendCodeButton' | 'startANewOfferButton' | 'didntReceiveEmailText';
type HaveExistingOfferInputPlaceholder = 'emailInput' | 'verificationCodeInput';

// Legal Disclaimer Section
type LegalDisclaimerSection = 'heading' | 'termsLink';

// STEP BY STEP SECTION
type StepByStepSection = 'Heading' | 'Subheading' | 'Step1Image' | 'Step1Title' | 'Step1Description' | 'Step2Image' | 'Step2Title' | 'Step2Description' | 'Step3Image' | 'Step3Title' | 'Step3Description' | 'startMyOfferButton';

// FAQ SECTION
type FAQSection = 'heading' | 'myInstantCashOffer' | 'myCar' | 'droppingOff' | 'contactUs' | 'startMyOfferButton';

// ===== TEXT/HEADING TYPES =====
type FooterSection = 'globalFooter' | 'heading' | 'workingHours' | 'phoneNumber' | 'emailAddress' | 'faqLink' | 'disclaimer' | 'termsLink';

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
      heading: page.getByTestId("ci-heading"),
      subheading: page.getByTestId("ci-sub-heading")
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
      vin: page.getByTestId('bi-tab-VIN'),
      licensePlate: page.getByTestId('bi-tab-LicensePlate'),
      makeModel: page.getByTestId('bi-tab-MakeModel')
    };

    this.dynamicInputLocators = {
      vin: page.getByTestId('vin-entry'),
      licensePlate: page.getByTestId('license-plate-entry'),
      state: page.getByTestId('state-entry'),
      mileage: page.getByTestId('mileage'),
      makeModel: page.getByTestId('ymm-model')
    };

    this.dynamicInputPlaceholderLocators = {
      vin: page.getByText(/Enter the 17-digit VIN/i),
      licensePlate: page.getByText(/Enter License Plate/i),
      state: page.getByText(/State/i),
      mileage: page.getByPlaceholder('Enter Mileage'),
      makeModel: page.getByText(/Enter Year Make and Model/i)
    };

    this.submitButtons = {
      startMyOffer: page.getByTestId('bi-btn-start-my-offer'),
      next: page.getByRole('button', { name: /^Next$/i }),
      continue: page.getByRole('button', { name: /^Continue$/i }),
      changeVehicle: page.getByRole('link', { name: /Change Vehicle/i })
    };

    this.dynamicEntryErrorMessages = {
      vin: page.getByText(/A VIN must contain exactly 17 characters./i),
      licensePlate: page.getByText(/Enter your License Plate and State./i),
      makeModel: page.getByText(/Based on information provided, this vehicle is ineligible for an Offer./i),
      mileage: page.getByText(/Please enter your mileage./i)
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
      heading: page.getByTestId("wmv-modal-header"),
      description: page.getByText(/The Vehicle Identification Number \(VIN\) always has exactly 17 characters/i),
      image: page.locator("svg[viewBox='0 0 403.582 513.321']"),
      closeButton: page.getByTestId('wmv-modal-close-button')
    };

    // ===== HAVE EXISTING OFFER SECTION =====
    this.haveExistingOfferLocators = {
      heading1: page.getByRole('heading', { name: /Quick check! Enter your email to access your Offer./i }),
      heading2: page.getByRole('heading', { name: /A verification code was sent to your email./i }),
      subheading1: page.getByText(/Enter your email address and we'll send you a code to access your offer./i),
      subheading2: page.getByText(/We.ve sent a code to/i),
      emailInput: page.locator("#email"),
      verificationCodeInput: page.locator("#code"),
      sendCodeButton: page.getByRole('button', { name: /Send Code/i }),
      accessMyOfferButton: page.getByRole('button', { name: /Access My Offer/i }),
      resendCodeButton: page.getByRole('button', { name: /Resend Code/i }),
      didntReceiveEmailText: page.getByText(/Didn't receive the email\?/i),
      startANewOfferButton: page.getByRole('button', { name: /Start a New Offer/i })
    };

    this.haveExistingOfferInputPlaceholders = {
      emailInput: page.getByText(/^Email$/),
      verificationCodeInput: page.getByText(/Verification Code/i)
    };

    // ===== WHY ENTER MY VIN SECTION =====
    this.whyEnterMyVinLocators = {
      heading: page.getByText(/Why Enter My VIN/i),
      subheading: page.getByText(/Unlock your car's style, equipment and more/i),
      image: page.getByRole('img', { name: 'why-vin' })
    };

    // ===== LEGAL DISCLAIMER SECTION =====
    this.legalDisclaimerSectionLocators = {
      heading: page.getByText(/\*For limitations/i),
      termsLink: page.getByRole('link', { name: /Program Terms and Conditions/i }).first()
    };

    // ===== STEP BY STEP SECTION =====
    this.stepByStepLocators = {
      Heading: page.getByRole('heading', { name: /Turn Your Vehicle Into Cash the Easy Way/i }),
      Subheading: page.getByRole('heading', { name: /Your no-obligation Offer is minutes away/i }),
      Step1Image: page.getByRole('img', { name: 'man-with-check' }),
      Step1Title: page.getByText(/We’ll Make You an Offer/i),
      Step1Description: page.getByText(/With your free, no-obligation Offer/i),
      Step2Image: page.getByRole('img', { name: 'car-at-dealer' }),
      Step2Title: page.getByText(/Bring in Your Car and Offer/i),
      Step2Description: page.getByText(/They’ll verify the Offer/i),
      Step3Image: page.getByRole('img', { name: 'car-and-money' }),
      Step3Title: page.getByText(/Decide to Get Paid or Trade/i),
      Step3Description: page.getByText(/If you’re looking for that next car/i),
      startMyOfferButton: page.getByTestId('bi-btn-step-by-step-start-my-offer')
    };

    // ===== FAQ SECTION =====
    this.faqSectionLocators = {
      heading: page.getByRole('heading', { name: /Frequently Asked Questions/i }),
      myInstantCashOffer: page.locator('div').filter({ hasText: /^My Instant Cash Offer$/ }).first(),
      myCar: page.locator('div').filter({ hasText: /^My Car$/ }).first(),
      droppingOff: page.locator('div').filter({ hasText: /^Dropping Off My Car$/ }).first(),
      contactUs: page.locator('div').filter({ hasText: /^Contact Us$/ }).first(),
      startMyOfferButton: page.getByTestId('bi-btn-faq-start-my-offer')
    };

    // ===== FOOTER SECTION =====
    this.footerSectionLocators = {
      globalFooter: page.locator('//div[@class="relative shadow-infinite shadow-clrs-off-white"]'),
      heading: page.getByRole('heading', { name: /How Can We Help/i }),
      workingHours: page.getByText('Mon - Fri: 8 a.m. - 8 p.m. ET'),
      phoneNumber: page.locator('div').filter({ hasText: /^\(855\) 269-2886$/ }),
      emailAddress: page.locator('div').filter({ hasText: /^InstantCashOffer@KBB\.com$/ }),
      faqLink: page.getByRole('link', { name: /Frequently Asked Questions/i }),
      disclaimer: page.getByTestId("ci-legal-text").getByText(/\*Not all vehicles are eligible for an Instant Cash Offer/i),
      termsLink: page.getByRole('link', { name: /Program Terms and Conditions/i }).nth(1)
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
      case 'vin':
        if (!data.vinInput?.vin) {
          throw new Error('entryType=vin but vinInput.vin is missing');
        }
        await this.selectDynamicEntryTab('vin');
        await this.fill(this.dynamicInputLocators.vin, data.vinInput.vin);
        await this.click(this.submitButtons.startMyOffer);
        break;

      case 'licensePlate':
        if (!data.licensePlateInput?.licensePlate || !data.licensePlateInput?.state) {
          throw new Error('entryType=licensePlate but licensePlateInput.licensePlate or state is missing');
        }
        await this.selectDynamicEntryTab('licensePlate');
        await this.fill(this.dynamicInputLocators.licensePlate, data.licensePlateInput.licensePlate);
        await this.selectDropdownOption(this.dynamicInputLocators.state, data.licensePlateInput.state);
        await this.click(this.submitButtons.startMyOffer);
        break;
    }

    // Step 2: Fill mileage
    await this.fill(this.dynamicInputLocators.mileage, data.mileage);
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
  
  private async assertSection(
    sectionData: any,
    locatorMap: Record<string, Locator>
  ) {
    const allLocators = this.getAllLocators();
    const flow = sectionData._flow;

    // ===== HANDLE FLOW (TRIGGER) =====
    if (flow?.trigger) {
      await this.handleTrigger(flow, allLocators);
    }

    // ===== ASSERT =====
    for (const key in sectionData) {
      if (key.startsWith('_')) continue;

      const config = sectionData[key];
      const locator = locatorMap[key];

      if (!locator) {
        console.warn(`!!! Locator not found for key: ${key}`);
        continue;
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

    // ===== HANDLE FLOW (CLOSE) =====
    // if (flow?.close) {
    //   await this.handleClose(flow, allLocators);
    // }
  }

  private async handleTrigger(flow: any, allLocators: Record<string, Locator>) {
    const triggerLocator = allLocators[flow.trigger];

    if (!triggerLocator) {
      throw new Error(`Trigger locator not found: ${flow.trigger}`);
    }

    // ===== SPECIAL CASE: START OFFER FLOW =====
    if (flow.trigger === 'startMyOffer') {
      // fill VIN trước
      if (flow.vin) {
        await this.fill(this.dynamicInputLocators.vin, flow.vin);
      }

      await this.click(triggerLocator);

      // wait mileage appear
      await this.expectVisible(this.dynamicInputLocators.mileage);
      return;
    }

    // ===== TAB SWITCH =====
    if (['vin', 'licensePlate', 'makeModel'].includes(flow.trigger)) {
      await this.click(triggerLocator);
      await this.page.waitForTimeout(300); // nhẹ thôi, tránh flaky
      return;
    }

    // ===== DEFAULT =====
    await this.click(triggerLocator);
  }

  // private async handleClose(flow: any, allLocators: Record<string, Locator>) {
  //   const closeLocator = allLocators[flow.close];

  //   if (!closeLocator) {
  //     throw new Error(`Close locator not found: ${flow.close}`);
  //   }

  //   await this.click(closeLocator);

  //   // ===== RESET STATE =====
  //   if (flow.close === 'vin') {
  //     await this.expectVisible(this.dynamicInputLocators.vin);
  //   }

  //   if (flow.defaultVisible === false) {
  //     await this.page.waitForTimeout(300);
  //   }
  // }

  async assertHeader(data: any) {
    await this.assertSection(data, this.headerLocators);
  }

  async assertHero(data: any) {
    await this.assertSection(data, this.heroSectionLocators);
  }

  async assertDealerInfo(data: any) {
    await this.assertSection(data, this.dealerInfoSectionLocators);
  }

  async assertDynamicEntryDefault(data: any) {
    await this.assertSection(data, {
      ...this.dynamicEntryTabLocators,
      vinInput: this.dynamicInputLocators.vin,
      startMyOffer: this.submitButtons.startMyOffer,
      whereIsMyVin: this.dynamicEntrySecondaryButtons.whereIsMyVin,
      haveExistingOffer: this.dynamicEntrySecondaryButtons.haveExistingOffer,
    });
  }

  async assertLicensePlateFlow(data: any) {
    await this.click(this.dynamicEntryTabLocators.licensePlate);

    await this.assertSection(data, {
      vinInput: this.dynamicInputLocators.vin,
      licensePlateInput: this.dynamicInputLocators.licensePlate,
      state: this.dynamicInputLocators.state
    });

    // reset về vin
    await this.click(this.dynamicEntryTabLocators.vin);
  }

  async assertMakeModelFlow(data: any) {
    await this.click(this.dynamicEntryTabLocators.makeModel);

    await this.assertSection(data, {
      vinInput: this.dynamicInputLocators.vin,
      makeModel: this.dynamicInputLocators.makeModel,
      makeModelExample: this.makeModelFlowTexts.makeModelExample
    });

    await this.click(this.dynamicEntryTabLocators.vin);
  }

  async assertMileageFlow(data: any, flowData: any) {
    // ===== fill VIN trước =====
    await this.fill(this.dynamicInputLocators.vin, flowData.vin);

    await this.click(this.submitButtons.startMyOffer);

    // ===== assert mileage screen =====
    await this.assertSection(data, {
      mileage: this.dynamicInputLocators.mileage,
      next: this.submitButtons.next
    });

    // reset state nếu có
  }

  async assertWhereIsMyVinModal(data: any) {
    await this.assertSection(data, this.whereIsVinLocators);
  }

  async assertHaveExistingOffer(data: any) {
    await this.assertSection(data, {
      ...this.haveExistingOfferLocators,
      ...this.haveExistingOfferInputPlaceholders
    });
  }

  async assertWhyEnterMyVin(data: any) {
    await this.assertSection(data, this.whyEnterMyVinLocators);
  }

  async assertLegalDisclaimer(data: any) {
    await this.assertSection(data, this.legalDisclaimerSectionLocators);
  }

  async assertStepByStep(data: any) {
    await this.assertSection(data, this.stepByStepLocators);
  }

  async assertFAQ(data: any) {
    await this.assertSection(data, this.faqSectionLocators);
  }

  async assertFooter(data: any) {
    await this.assertSection(data, this.footerSectionLocators);
  }
}