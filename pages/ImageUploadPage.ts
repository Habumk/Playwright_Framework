import { BasePage } from './BasePage.js';
import { Locator, Page, expect } from '@playwright/test';

type ImageUploadZone = 'front' | 'rear' | 'driverSide' | 'passengerSide' | 'dashboard' | 'seating';


/**
 * ImageUploadPage - Page Object for Step 4: Vehicle Image Capture
 * Contains 6 upload zones for vehicle photos
 */
export class ImageUploadPage extends BasePage {

  // ============ UPLOAD ZONES ============
  private readonly ImageUploadZones: Record<ImageUploadZone, Locator>;
  private readonly nextButton: Locator;
  private readonly uploadTickIcon: Locator;

  constructor(page: Page) {
    super(page);
    // Initialize file input locators
    this.ImageUploadZones = {
      front: page.locator('input[type="file"][aria-label="Front"]'),
      rear: page.locator('input[type="file"][aria-label="Rear"]'),
      driverSide: page.locator('input[type="file"][aria-label="Driver\'s Side"]'),
      passengerSide: page.locator('input[type="file"][aria-label="Passenger\'s Side"]'),
      dashboard: page.locator('input[type="file"][aria-label="Dashboard"]'),
      seating: page.locator('input[type="file"][aria-label="Seating"]'),
    };
    this.nextButton = page.getByRole('button', { name: /Next/i });
    this.uploadTickIcon = page.locator('svg path[fill="#81F44A"]');
  }

  // ============ PAGE METHODS ============

  async uploadMultipleImages(imageData: { zone: ImageUploadZone; filePath: string }[]) {
    for (const { zone, filePath } of imageData) {
      await this.uploadSingleImage(zone, filePath);
    }
    await this.isUploadSuccessful(imageData.length);
    await this.clickNextButton();
  }

  private async uploadSingleImage(zone: ImageUploadZone, filePath: string) {
    switch (zone) {
      case 'front':
        await this.uploadFile(this.ImageUploadZones.front, filePath);
        break;
      case 'rear':
        await this.uploadFile(this.ImageUploadZones.rear, filePath);
        break;
      case 'driverSide':
        await this.uploadFile(this.ImageUploadZones.driverSide, filePath);
        break;
      case 'passengerSide':
        await this.uploadFile(this.ImageUploadZones.passengerSide, filePath);
        break;
      case 'dashboard':
        await this.uploadFile(this.ImageUploadZones.dashboard, filePath);
        break;
      case 'seating':
        await this.uploadFile(this.ImageUploadZones.seating, filePath);
        break;
    }
  }

  private async isUploadSuccessful(imageCount: number) {
    await expect(this.uploadTickIcon).toHaveCount(imageCount);
  }

  private async clickNextButton() {
    await this.click(this.nextButton);
  }

}
