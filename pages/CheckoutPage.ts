import { Page } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goToCart() {
    await this.page.click('.shopping_cart_link');
  }

  async proceedToCheckout() {
    await this.page.click('[data-test="checkout"]');
  }

  async fillCustomerInfo(firstName: string, lastName: string, zip: string) {
    await this.page.fill('[data-test="firstName"]', firstName);
    await this.page.fill('[data-test="lastName"]', lastName);
    await this.page.fill('[data-test="postalCode"]', zip);
    await this.page.click('[data-test="continue"]');
  }

  async finishCheckout() {
    await this.page.click('[data-test="finish"]');
  }

  async getConfirmationMessage() {
    return await this.page.textContent('[data-test="complete-header"]');
  }
}