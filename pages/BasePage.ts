import { Page, Locator, expect } from '@playwright/test';
import { logger } from '../utils/logger.util.js';

type AssertOptions = {
    soft?: boolean;
    timeout?: number;
};

export class BasePage {
    protected page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // ============ CORE WAIT ============
    async waitForVisible(locator: Locator, timeout: number = 15000) {
        await locator.waitFor({ state: 'visible', timeout });
    }

    async waitForAttached(locator: Locator) {
        await locator.waitFor({ state: 'attached' });
    }

    async waitForEnabled(locator: Locator) {
        await expect(locator).toBeEnabled();
    }

    async waitForHidden(locator: Locator) {
        await expect(locator).toBeHidden();
    }

    // ============ PAGE STATE ============
    async waitForNetworkIdle() {
        await this.page.waitForLoadState('networkidle');
    }

    async waitForPageLoadComplete() {
        await this.page.waitForLoadState('domcontentloaded');
        await this.page.waitForLoadState('networkidle');
    }

    async isVisibleForFlow(locator: Locator, timeout: number = 3000): Promise<boolean> {
        try {
            await locator.waitFor({ state: 'visible', timeout });
            return true;
        } catch {
            return false;
        }
    }

    // ============ NAVIGATION ============
    async navigate(url: string) {
        logger.info(`Navigate to: ${url}`);
        await this.page.goto(url, { waitUntil: 'domcontentloaded' });
        await this.waitForNetworkIdle();
    }

    async reload() {
        logger.info('Reload page');
        await this.page.reload();
        await this.waitForNetworkIdle();
    }

    // ============ ELEMENT INTERACTIONS ============
    async click(locator: Locator) {
        logger.info(`Click element`);
        await this.waitForVisible(locator);
        await this.waitForEnabled(locator);
        await locator.click();
    }

    async check(locator: Locator) {
        logger.info(`Check element`);
        await this.waitForVisible(locator);
        await this.waitForEnabled(locator);
        await locator.check({ force: true });
    }

    async fill(locator: Locator, value: string) {
        logger.info(`Fill element: ${value}`);
        await this.waitForVisible(locator);
        await locator.fill('');
        await locator.fill(value);
    }

    async type(locator: Locator, value: string) {
        logger.info(`Type element: ${value}`);
        await this.waitForVisible(locator);
        await locator.fill('');
        await locator.pressSequentially(value, { delay: 30 });
    }

    async hover(locator: Locator) {
        logger.info(`Hover element`);
        await this.waitForVisible(locator);
        await locator.hover();
    }

    async press(locator: Locator, key: string) {
        logger.info(`Press key: ${key}`);
        await this.waitForVisible(locator);
        await locator.press(key);
    }

    // ============ DROPDOWN ============
    async selectDropdownOption(locator: Locator, value: string) {
        logger.info(`Select dropdown option: ${value}`);
        await this.waitForVisible(locator);
        await this.waitForEnabled(locator);
        await locator.selectOption(value);
    }

    // ============ FILE UPLOAD ============
    async uploadFile(locator: Locator, filePath: string) {
        logger.info(`Upload file: ${filePath}`);
        await this.waitForAttached(locator);
        await locator.setInputFiles(filePath);
    }

    // ============ SPECIAL ============
    async clickWhenReady(locator: Locator) {
        logger.info(`Click when ready`);
        await this.waitForAttached(locator);
        await locator.click();
    }

    // ============ CHECK VISIBLE ============
    async isVisible(locator: Locator): Promise<boolean> {
        try {
            await this.waitForVisible(locator);
            return true;
        } catch {
            return false;
        }
    }

    // ============ GET DATA ============
    async getText(locator: Locator): Promise<string> {
        await this.waitForVisible(locator);
        return await locator.innerText();
    }

    async getValue(locator: Locator): Promise<string> {
        await this.waitForVisible(locator);
        return await locator.inputValue();
    }

    // ============ INTERNAL ASSERT HANDLER ============
    private getExpect(options?: AssertOptions) {
        return options?.soft ? expect.soft : expect;
    }

    private logAssert(action: string, expected?: string) {
        if (expected) {
            logger.info(`[ASSERT] ${action} → expected: ${expected}`);
        } else {
            logger.info(`[ASSERT] ${action}`);
        }
    }

    // ============ ASSERTIONS (UPGRADED) ============

    async expectVisible(locator: Locator, options?: AssertOptions) {
        this.logAssert('Visible');
        await this.getExpect(options)(locator).toBeVisible({ timeout: options?.timeout ?? 15000 });
    }

    async expectHidden(locator: Locator, options?: AssertOptions) {
        this.logAssert('Hidden');
        await this.getExpect(options)(locator).toBeHidden({ timeout: options?.timeout ?? 15000 });
    }

    async expectText(locator: Locator, text: string, options?: AssertOptions) {
        this.logAssert('Text', text);
        await this.getExpect(options)(locator).toHaveText(text);
    }

    async expectContainText(locator: Locator, text: string, options?: AssertOptions) {
        this.logAssert('Contain Text', text);
        await this.getExpect(options)(locator).toContainText(text);
    }

    async expectValue(locator: Locator, value: string, options?: AssertOptions) {
        this.logAssert('Value', value);
        await this.getExpect(options)(locator).toHaveValue(value);
    }

    async expectPlaceholder(locator: Locator, value: string, options?: AssertOptions) {
        this.logAssert('Placeholder', value);
        await this.getExpect(options)(locator).toHaveAttribute('placeholder', value);
    }

    async scrollIntoView(locator: Locator) {
        await this.waitForVisible(locator);
        await locator.scrollIntoViewIfNeeded();
    }
}