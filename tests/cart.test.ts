import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CartPage } from '../pages/CartPage';

test.describe('Cart Tests', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('Add item to cart should update cart count', async ({ page }) => {
    const cartPage = new CartPage(page);
    await cartPage.addFirstItemToCart();
    const count = await cartPage.getCartCount();
    expect(count).toBe('1');
  });

  test('Cart page should show added item', async ({ page }) => {
    const cartPage = new CartPage(page);
    await cartPage.addFirstItemToCart();
    await cartPage.goToCart();
    const items = await cartPage.getCartItems();
    expect(items.length).toBe(1);
  });

  test('Remove item from cart should empty cart', async ({ page }) => {
    const cartPage = new CartPage(page);
    await cartPage.addFirstItemToCart();
    await cartPage.goToCart();
    await cartPage.removeItemFromCart();
    const items = await cartPage.getCartItems();
    expect(items.length).toBe(0);
  });

});
