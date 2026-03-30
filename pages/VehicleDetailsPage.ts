import { BasePage } from './BasePage.js';
import { Locator, Page } from '@playwright/test';

// ============ TYPES ============
type Question = 'keys' | 'modifications';
type YesNo = 'yes' | 'no';
type Color = 'Black' | 'White' | 'Gray'; // Add more colors as needed

/**
 * VehicleDetailsPage - Page Object for Step 2: Vehicle Details
 * Contains engine, transmission, drivetrain, features, color, and modification questions
 */
export class VehicleDetailsPage extends BasePage {

  // ============ FORM ELEMENTS ============
  private readonly questionAnswers: Record<Question, Record<YesNo, Locator>>;
  private readonly colors: Record<Color, Locator>;
  private readonly nextButton: Locator;

  constructor(page: Page) {
    super(page);

    // Question buttons mapped by question type and answer
    this.questionAnswers = {
      keys: {
        yes: page.getByRole('radio', { name: /Yes/i }).nth(0),
        no: page.getByRole('radio', { name: /No/i }).nth(0),
      },
      modifications: {
        yes: page.getByRole('radio', { name: /Yes/i }).nth(1),
        no: page.getByRole('radio', { name: /No/i }).nth(1),
      }
    };

    this.colors = {
      Black: page.getByRole('button', { name: /Black/i }),
      White: page.getByRole('button', { name: /White/i }),
      Gray: page.getByRole('button', { name: /Gray/i }),
      // Add more colors as needed
    };

    this.nextButton = page.getByRole('button', { name: /Next/i });
  }

  // ============ PAGE METHODS ============

  async completeVehicleDetailsHappyCaseVIN(color: Color) {
    if (await this.isVisibleForFlow(this.colors[color])) {
      await this.selectVehicleColors(color);
    }

    await this.completeQuestions([
      { question: 'keys', answer: 'yes' },
      { question: 'modifications', answer: 'no' }
    ]);
    await this.clickNext();
  }

  async completeVehicleDetailsHappyCaseLicensePlate(color: Color) {
    if (await this.isVisibleForFlow(this.colors[color])) {
      await this.selectVehicleColors(color);
    }
    await this.completeQuestions([
      { question: 'keys', answer: 'yes' },
      { question: 'modifications', answer: 'no' }
    ]);
    await this.clickNext();
  }

  private async selectVehicleColors(color: Color) {
    const colorOption = this.colors[color];
    await this.click(colorOption);
  }


  private async completeQuestions(answers: { question: Question; answer: YesNo }[]) {
    for (const { question, answer } of answers) {
      await this.answerQuestion(question, answer);
    }
  }

  private async answerQuestion(question: Question, answer: YesNo) {
    const button = this.getQuestionButton(question, answer);
    await this.click(button);
  }

  private getQuestionButton(question: Question, answer: YesNo): Locator {
    return this.questionAnswers[question][answer];
  }

  private async clickNext() {
    await this.click(this.nextButton);
  }
}

