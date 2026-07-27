import { Page } from '@playwright/test';

export class CartPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async addFirstItemToCart() {
    await this.page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
  }

  async goToCart() {
    await this.page.click('.shopping_cart_link');
  }

  async getCartCount() {
    return await this.page.textContent('.shopping_cart_badge');
  }

  async removeItemFromCart() {
    await this.page.click('[data-test="remove-sauce-labs-backpack"]');
  }

  async getCartItems() {
    return await this.page.$$('.cart_item');
  }
}