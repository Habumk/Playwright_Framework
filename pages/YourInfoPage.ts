import { BasePage } from './BasePage.js';
import { Locator, Page } from '@playwright/test';

// ============ TYPES ============
type UserInfoField = 'firstName' | 'lastName' | 'email' | 'phone' | 'zipCode';

/**
 * YourInfoPage - Page Object for Step 7: Your Contact Information
 * Contains form fields for user information and terms acceptance
 */
export class YourInfoPage extends BasePage {

    // ============ FORM FIELDS ============
    private readonly userInfoInputs: Record<UserInfoField, Locator>;
    private readonly acceptTermsCheckbox: Locator;
    private readonly getMyOfferButton: Locator;

    constructor(page: Page) {
        super(page);

        // Map each field to its input locator
        this.userInfoInputs = {
            firstName: page.getByRole('textbox', { name: 'First Name' }),
            lastName: page.getByRole('textbox', { name: 'Last Name' }),
            email: page.getByRole('textbox', { name: 'Email Address' }),
            phone: page.getByRole('textbox', { name: 'Phone Number' }),
            zipCode: page.getByRole('spinbutton', { name: 'ZIP Code' })
        };
        this.acceptTermsCheckbox = page.locator('input[type="checkbox"][name="checkboxToggle"]');
        this.getMyOfferButton = page.getByRole('button', { name: /Get My Offer/i });
    }

    // ============ PAGE METHODS ============

    async completeYourInfoHappyCase(userInfoData: {
        firstName: string, lastName: string, email: string, phone: string, zipCode: string
    }) {
        await this.fillUserInfo([
            { field: 'firstName', value: userInfoData.firstName },
            { field: 'lastName', value: userInfoData.lastName },
            { field: 'email', value: userInfoData.email },
            { field: 'phone', value: userInfoData.phone },
            { field: 'zipCode', value: userInfoData.zipCode }
        ]);
        await this.acceptTerms();
        await this.submitOffer();
    }

    async fillUserInfo(userInfoData: { field: UserInfoField; value: string }[]) {
        for (const { field, value } of userInfoData) {
            await this.fillField(field, value);
        }
    }

    private async fillField(field: UserInfoField, value: string) {
        const input = this.userInfoInputs[field];
        if (!input) {
            throw new Error(`Invalid user info field: ${field}`);
        }
        await this.fill(input, value);
    }

    private async acceptTerms() {
        await this.check(this.acceptTermsCheckbox);
    }

    private async submitOffer() {
        await this.click(this.getMyOfferButton);
    }
}

