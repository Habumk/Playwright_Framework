import { BasePage } from './BasePage.js';
import { Locator, Page } from '@playwright/test';
import { logger } from '../utils/logger.util.js';

// ============ SECTION TYPES ============

// HEADER
type KbbHeader = 'globalHeader' | 'kbbLogo' | 'kbbLogoSecond';

// HERO SECTION
type HeroSection = 'kbbSubLogo' | 'heading' | 'subheading';

// DEALER INFO SECTION
type DealerInfoSection = 'dealerLabel' | 'dealerName' | 'dealerPhone' | 'mainImage';

// DYNAMIC ENTRY FORM
type DynamicEntryTabs = 'vin' | 'licensePlate' | 'makeModel';
type DynamicInputFields = 'vin' | 'licensePlate' | 'state' | 'makeModel' | 'mileage';
type DynamicInputPlaceholders = 'vin' | 'licensePlate' | 'state' | 'makeModel' | 'mileage';
type SubmitButton = 'startMyOffer' | 'next' | 'continue' | 'changeVehicle';
type DynamicEntryErrorField = 'vin' | 'licensePlate' | 'makeModel' | 'mileage'
type MakeModelFlowText = 'makeModelExample';
type DynamicEntrySecondaryButton = 'whereIsMyVin' | 'haveExistingOffer';

// Where is my VIN modal
type WhereIsVINFields = 'heading' | 'description' | 'image' | 'closeButton';

// Have Existing Offer flow
type HaveExistingOfferFields = 'heading1' | 'heading2' | 'subheading1' | 'subheading2' | 'emailInput' | 'verificationCodeInput' | 'sendCodeButton' | 'accessMyOfferButton' | 'resendCodeButton' | 'startANewOfferButton' | 'didntReceiveEmailText';
type HaveExistingOfferInputPlaceholder = 'emailInput' | 'verificationCodeInput';

// Why Enter My VIN
type WhyEnterMyVIN = 'heading' | 'subheading' | 'image';

// Legal Disclaimer Section
type LegalDisclaimerSection = 'heading' | 'termsLink';

// STEP BY STEP SECTION
type StepByStepSection = 'Heading' | 'Subheading' | 'Step1Image' | 'Step1Title' | 'Step1Description' | 'Step2Image' | 'Step2Title' | 'Step2Description' | 'Step3Image' | 'Step3Title' | 'Step3Description'  | 'startMyOfferButton';

// FAQ SECTION
type FAQSection = 'heading'|'myInstantCashOffer' | 'myCar' | 'droppingOff' | 'contactUs' | 'startMyOfferButton';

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
      description: page.getByText(/The Vehicle Identification Number/i),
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
      emailInput: page.getByText(/Email/i),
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
      heading: page.getByTestId("ci-legal-text"),
      termsLink: page.getByRole('link', { name: /Program Terms and Conditions/i })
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
      disclaimer: page.getByTestId("ci-legal-text"),
      termsLink: page.getByRole('link', { name: /Program Terms and Conditions/i })
    };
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

  /**
   * Verify Landing Page UI Elements using Switch Case pattern
   * Accepts data object containing section -> element -> verification data
   * For each element, uses switch case to assign locator, then verifies visibility and text
   */
  async verifyLandingPageUIElements(data: any) {
    // Wait for page to fully load before performing assertions
    await this.waitForPageLoadComplete();
    
    const sections = Object.keys(data);
    
    for (const section of sections) {
      const sectionData = data[section];

      // ===== HANDLE PREREQUISITE FLOWS =====
      // For dynamicEntryForm, check which elements need to be verified and setup accordingly
      if (section === 'dynamicEntryForm') {
        const elements = Object.keys(sectionData).filter(key => key !== '_metadata');
        const metadata = sectionData._metadata || {};
        
        // Check if we need to verify licensePlate elements
        if (elements.some(e => ['licensePlateInput', 'stateInput', 'licensePlatePlaceholder'].includes(e)) && 
            !elements.includes('mileageInput')) {
          logger.info(`📋 Switching to License Plate tab`);
          await this.click(this.dynamicEntryTabLocators.licensePlate);
          await this.waitForPageLoadComplete();
        }
        
        // Check if we need to verify makeModel elements
        if (elements.some(e => ['makeModelInput', 'makeModelPlaceholder'].includes(e)) && 
            !elements.includes('mileageInput')) {
          logger.info(`📋 Switching to Make Model tab`);
          await this.click(this.dynamicEntryTabLocators.makeModel);
          await this.waitForPageLoadComplete();
        }
        
        // Check if we need to verify mileage elements - need to complete VIN flow first
        if (elements.includes('mileageInput') || elements.includes('mileagePlaceholder')) {
          logger.info(`🚗 Starting VIN flow to reach mileage page`);
          const vinValue = metadata.vinValue || '';
          const mileageValue = metadata.mileageValue || '';
          
          if (vinValue && mileageValue) {
            // Complete VIN entry and reach mileage page
            await this.fill(this.dynamicInputLocators.vin, vinValue);
            await this.click(this.submitButtons.startMyOffer);
            await this.waitForPageLoadComplete();
          }
        }
      }

      // ===== HANDLE ROUTING: Click trigger if needed =====
      if (sectionData._metadata?.triggerElement) {
        const [triggerSection, triggerElement] = sectionData._metadata.triggerElement.split('.');
        // Get the trigger locator from data
        let triggerLocator: Locator | null = null;
        
        // Find trigger element among all test data
        if (data[triggerSection] && data[triggerSection][triggerElement]) {
          // We'll click the trigger element - build its locator
          triggerLocator = await this.getTriggerLocator(triggerSection, triggerElement);
          if (triggerLocator) {
            logger.info(`🔓 Opening ${section} - clicking trigger: ${sectionData._metadata.triggerElement}`);
            await this.click(triggerLocator);
            await this.waitForPageLoadComplete();
          }
        }
      }

      // ===== VERIFY ELEMENTS IN SECTION =====
      const elements = Object.keys(sectionData).filter(key => key !== '_metadata');
      
      for (const elementKey of elements) {
        const elementData = sectionData[elementKey];
        let locator: Locator | null = null;

        // ===== SWITCH CASE TO ASSIGN LOCATOR BASED ON ELEMENT KEY =====
        switch (`${section}.${elementKey}`) {
          // ===== HEADER SECTION =====
          case 'headerSection.globalHeader':
            locator = this.headerLocators.globalHeader;
            break;
          case 'headerSection.kbbLogo':
            locator = this.headerLocators.kbbLogo;
            break;
          case 'headerSection.kbbLogoSecond':
            locator = this.headerLocators.kbbLogoSecond;
            break;

          // ===== HERO SECTION =====
          case 'heroSection.kbbSubLogo':
            locator = this.heroSectionLocators.kbbSubLogo;
            break;
          case 'heroSection.heading':
            locator = this.heroSectionLocators.heading;
            break;
          case 'heroSection.subheading':
            locator = this.heroSectionLocators.subheading;
            break;

          // ===== DEALER INFO SECTION =====
          case 'dealerInfoSection.dealerLabel':
            locator = this.dealerInfoSectionLocators.dealerLabel;
            break;
          case 'dealerInfoSection.dealerName':
            locator = this.dealerInfoSectionLocators.dealerName;
            break;
          case 'dealerInfoSection.dealerPhone':
            locator = this.dealerInfoSectionLocators.dealerPhone;
            break;
          case 'dealerInfoSection.mainImage':
            locator = this.dealerInfoSectionLocators.mainImage;
            break;

          // ===== DYNAMIC ENTRY FORM =====
          case 'dynamicEntryForm.vinTab':
            locator = this.dynamicEntryTabLocators.vin;
            break;
          case 'dynamicEntryForm.licensePlateTab':
            locator = this.dynamicEntryTabLocators.licensePlate;
            break;
          case 'dynamicEntryForm.makeModelTab':
            locator = this.dynamicEntryTabLocators.makeModel;
            break;
          case 'dynamicEntryForm.vinInput':
            locator = this.dynamicInputLocators.vin;
            break;
          case 'dynamicEntryForm.licensePlateInput':
            locator = this.dynamicInputLocators.licensePlate;
            break;
          case 'dynamicEntryForm.stateInput':
            locator = this.dynamicInputLocators.state;
            break;
          case 'dynamicEntryForm.makeModelInput':
            locator = this.dynamicInputLocators.makeModel;
            break;
          case 'dynamicEntryForm.mileageInput':
            locator = this.dynamicInputLocators.mileage;
            break;
          case 'dynamicEntryForm.startMyOfferButton':
            locator = this.submitButtons.startMyOffer;
            break;
          case 'dynamicEntryForm.nextButton':
            locator = this.submitButtons.next;
            break;
          case 'dynamicEntryForm.continueButton':
            locator = this.submitButtons.continue;
            break;
          case 'dynamicEntryForm.whereIsMyVinButton':
            locator = this.dynamicEntrySecondaryButtons.whereIsMyVin;
            break;
          case 'dynamicEntryForm.haveExistingOfferLink':
            locator = this.dynamicEntrySecondaryButtons.haveExistingOffer;
            break;
          case 'dynamicEntryForm.makeModelExample':
            locator = this.makeModelFlowTexts.makeModelExample;
            break;

          // ===== WHERE IS VIN MODAL =====
          case 'whereIsVinModal.heading':
            locator = this.whereIsVinLocators.heading;
            break;
          case 'whereIsVinModal.description':
            locator = this.whereIsVinLocators.description;
            break;
          case 'whereIsVinModal.image':
            locator = this.whereIsVinLocators.image;
            break;
          case 'whereIsVinModal.closeButton':
            locator = this.whereIsVinLocators.closeButton;
            break;

          // ===== HAVE EXISTING OFFER SECTION =====
          case 'haveExistingOfferSection.heading1':
            locator = this.haveExistingOfferLocators.heading1;
            break;
          case 'haveExistingOfferSection.heading2':
            locator = this.haveExistingOfferLocators.heading2;
            break;
          case 'haveExistingOfferSection.subheading1':
            locator = this.haveExistingOfferLocators.subheading1;
            break;
          case 'haveExistingOfferSection.subheading2':
            locator = this.haveExistingOfferLocators.subheading2;
            break;
          case 'haveExistingOfferSection.emailInput':
            locator = this.haveExistingOfferLocators.emailInput;
            break;
          case 'haveExistingOfferSection.verificationCodeInput':
            locator = this.haveExistingOfferLocators.verificationCodeInput;
            break;
          case 'haveExistingOfferSection.sendCodeButton':
            locator = this.haveExistingOfferLocators.sendCodeButton;
            break;
          case 'haveExistingOfferSection.accessMyOfferButton':
            locator = this.haveExistingOfferLocators.accessMyOfferButton;
            break;
          case 'haveExistingOfferSection.resendCodeButton':
            locator = this.haveExistingOfferLocators.resendCodeButton;
            break;
          case 'haveExistingOfferSection.didntReceiveEmailText':
            locator = this.haveExistingOfferLocators.didntReceiveEmailText;
            break;
          case 'haveExistingOfferSection.startANewOfferButton':
            locator = this.haveExistingOfferLocators.startANewOfferButton;
            break;

          // ===== WHY ENTER VIN SECTION =====
          case 'whyEnterVinSection.heading':
            locator = this.whyEnterMyVinLocators.heading;
            break;
          case 'whyEnterVinSection.subheading':
            locator = this.whyEnterMyVinLocators.subheading;
            break;
          case 'whyEnterVinSection.image':
            locator = this.whyEnterMyVinLocators.image;
            break;

          // ===== LEGAL DISCLAIMER SECTION =====
          case 'legalDisclaimerSection.heading':
            locator = this.legalDisclaimerSectionLocators.heading;
            break;
          case 'legalDisclaimerSection.termsLink':
            locator = this.legalDisclaimerSectionLocators.termsLink;
            break;

          // ===== STEP BY STEP SECTION =====
          case 'stepByStepSection.heading':
            locator = this.stepByStepLocators.Heading;
            break;
          case 'stepByStepSection.subheading':
            locator = this.stepByStepLocators.Subheading;
            break;
          case 'stepByStepSection.step1Image':
            locator = this.stepByStepLocators.Step1Image;
            break;
          case 'stepByStepSection.step1Title':
            locator = this.stepByStepLocators.Step1Title;
            break;
          case 'stepByStepSection.step1Description':
            locator = this.stepByStepLocators.Step1Description;
            break;
          case 'stepByStepSection.step2Image':
            locator = this.stepByStepLocators.Step2Image;
            break;
          case 'stepByStepSection.step2Title':
            locator = this.stepByStepLocators.Step2Title;
            break;
          case 'stepByStepSection.step2Description':
            locator = this.stepByStepLocators.Step2Description;
            break;
          case 'stepByStepSection.step3Image':
            locator = this.stepByStepLocators.Step3Image;
            break;
          case 'stepByStepSection.step3Title':
            locator = this.stepByStepLocators.Step3Title;
            break;
          case 'stepByStepSection.step3Description':
            locator = this.stepByStepLocators.Step3Description;
            break;
          case 'stepByStepSection.startMyOfferButton':
            locator = this.stepByStepLocators.startMyOfferButton;
            break;

          // ===== FAQ SECTION =====
          case 'faqSection.heading':
            locator = this.faqSectionLocators.heading;
            break;
          case 'faqSection.myInstantCashOffer':
            locator = this.faqSectionLocators.myInstantCashOffer;
            break;
          case 'faqSection.myCar':
            locator = this.faqSectionLocators.myCar;
            break;
          case 'faqSection.droppingOff':
            locator = this.faqSectionLocators.droppingOff;
            break;
          case 'faqSection.contactUs':
            locator = this.faqSectionLocators.contactUs;
            break;
          case 'faqSection.startMyOfferButton':
            locator = this.faqSectionLocators.startMyOfferButton;
            break;

          // ===== FOOTER SECTION =====
          case 'footerSection.globalFooter':
            locator = this.footerSectionLocators.globalFooter;
            break;
          case 'footerSection.heading':
            locator = this.footerSectionLocators.heading;
            break;
          case 'footerSection.workingHours':
            locator = this.footerSectionLocators.workingHours;
            break;
          case 'footerSection.phoneNumber':
            locator = this.footerSectionLocators.phoneNumber;
            break;
          case 'footerSection.emailAddress':
            locator = this.footerSectionLocators.emailAddress;
            break;
          case 'footerSection.faqLink':
            locator = this.footerSectionLocators.faqLink;
            break;
          case 'footerSection.disclaimer':
            locator = this.footerSectionLocators.disclaimer;
            break;
          case 'footerSection.termsLink':
            locator = this.footerSectionLocators.termsLink;
            break;

          // ===== DYNAMIC INPUT PLACEHOLDERS =====
          case 'dynamicInputPlaceholders.vinPlaceholder':
            locator = this.dynamicInputPlaceholderLocators.vin;
            break;
          case 'dynamicInputPlaceholders.licensePlatePlaceholder':
            locator = this.dynamicInputPlaceholderLocators.licensePlate;
            break;
          case 'dynamicInputPlaceholders.statePlaceholder':
            locator = this.dynamicInputPlaceholderLocators.state;
            break;
          case 'dynamicInputPlaceholders.makeModelPlaceholder':
            locator = this.dynamicInputPlaceholderLocators.makeModel;
            break;
          case 'dynamicInputPlaceholders.mileagePlaceholder':
            locator = this.dynamicInputPlaceholderLocators.mileage;
            break;

          // ===== HAVE EXISTING OFFER INPUT PLACEHOLDERS =====
          case 'haveExistingOfferInputPlaceholders.emailPlaceholder':
            locator = this.haveExistingOfferInputPlaceholders.emailInput;
            break;
          case 'haveExistingOfferInputPlaceholders.verificationCodePlaceholder':
            locator = this.haveExistingOfferInputPlaceholders.verificationCodeInput;
            break;

          // ===== ERROR MESSAGES =====
          case 'errorMessages.vinError':
            locator = this.dynamicEntryErrorMessages.vin;
            break;
          case 'errorMessages.licensePlateError':
            locator = this.dynamicEntryErrorMessages.licensePlate;
            break;
          case 'errorMessages.makeModelError':
            locator = this.dynamicEntryErrorMessages.makeModel;
            break;
          case 'errorMessages.mileageError':
            locator = this.dynamicEntryErrorMessages.mileage;
            break;

          default:
            throw new Error(`Unknown element: ${section}.${elementKey}`);
        }

        // ===== VERIFY VISIBILITY AND TEXT COMPARISON =====
        if (locator) {
          // Check if element should be visible
          if (elementData.shouldBeVisible) {
            await this.verifyVisible(locator, `${section}.${elementKey} should be visible`);
            
            // Check and compare expected text only if element is visible
            if (elementData.expectedText) {
              await this.verifyTextContent(
                locator, 
                elementData.expectedText, 
                `${section}.${elementKey}`
              );
            }
          } else {
            await this.verifyNotVisible(locator, `${section}.${elementKey} should not be visible`);
          }
        }
      }

      // ===== HANDLE RETURN FROM MILEAGE PAGE =====
      if (section === 'dynamicEntryForm') {
        const elements = Object.keys(sectionData).filter(key => key !== '_metadata');
        const completedMileageFlow = elements.includes('mileageInput') || elements.includes('mileagePlaceholder');
        
        if (completedMileageFlow) {
          // Check if changeVehicle button is visible (means we're on mileage page)
          const changeVehicleVisible = await this.isVisibleForFlow(this.submitButtons.changeVehicle);
          if (changeVehicleVisible) {
            logger.info(`🔄 Returning to Dynamic Entry Form from Mileage page`);
            await this.click(this.submitButtons.changeVehicle);
            await this.waitForPageLoadComplete();
          }
        }
      }

      // ===== HANDLE ROUTING: Close trigger if needed =====
      if (sectionData._metadata?.closeElement) {
        const [closeSection, closeElement] = sectionData._metadata.closeElement.split('.');
        const closeLocator = this.getTriggerLocator(closeSection, closeElement);
        if (closeLocator) {
          logger.info(`🔒 Closing ${section} - clicking close: ${sectionData._metadata.closeElement}`);
          await this.click(closeLocator);
          await this.waitForPageLoadComplete();
        }
      } else if (sectionData._metadata?.triggerElement) {
        // If trigger exists but no closeElement, navigate back to landing page state
        logger.info(`🔄 Resetting page state after ${section}`);
        await this.reload();
      }
    }
  }

  /**
   * Get trigger locator based on section and element key
   */
  private getTriggerLocator(section: string, elementKey: string): Locator | null {
    const key = `${section}.${elementKey}`;
    
    switch (key) {
      // DYNAMIC ENTRY FORM triggers
      case 'dynamicEntryForm.whereIsMyVinButton':
        return this.dynamicEntrySecondaryButtons.whereIsMyVin;
      case 'dynamicEntryForm.haveExistingOfferLink':
        return this.dynamicEntrySecondaryButtons.haveExistingOffer;
      
      // WHERE IS VIN MODAL close
      case 'whereIsVinModal.closeButton':
        return this.whereIsVinLocators.closeButton;
      
      // HAVE EXISTING OFFER close
      case 'haveExistingOfferSection.startANewOfferButton':
        return this.haveExistingOfferLocators.startANewOfferButton;
      
      default:
        return null;
    }
  }

  /**
   * Verify element is visible
   * Use expectVisible from BasePage which throws error with proper assertion message
   */
  private async verifyVisible(locator: Locator, message: string) {
    try {
      await this.expectVisible(locator);
    } catch (error) {
      throw new Error(`❌ ${message} - Element is not visible`);
    }
  }

  /**
   * Verify element is not visible
   * Check if element is visible and throw error with provided message if it is
   */
  private async verifyNotVisible(locator: Locator, message: string) {
    const isVisible = await this.isVisible(locator);
    if (isVisible) {
      throw new Error(`❌ ${message} - Element should not be visible but is currently visible`);
    }
  }

  /**
   * Verify text content (case-insensitive partial match)
   * Compares actual text with expected text
   * Uses getText() from BasePage to get innerText
   */
  private async verifyTextContent(locator: Locator, expectedText: string, elementKey: string) {
    try {
      const actualText = await this.getText(locator);
      
      if (!actualText.toLowerCase().includes(expectedText.toLowerCase())) {
        throw new Error(
          `❌ Text mismatch for ${elementKey}\n` +
          `   Expected: "${expectedText}"\n` +
          `   Actual: "${actualText}"`
        );
      }
    } catch (error) {
      // If it's our custom error, re-throw it
      if (error instanceof Error && error.message.startsWith('❌')) {
        throw error;
      }
      // If element is not visible or other error, provide detailed message
      throw new Error(
        `❌ Cannot verify text for ${elementKey}\n` +
        `   Expected text: "${expectedText}"\n` +
        `   Error: ${error instanceof Error ? error.message : 'Unknown error'}`
      );
    }
  }
}