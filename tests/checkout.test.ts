import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Checkout Tests', () => {

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('Complete checkout should show confirmation', async ({ page }) => {
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);
    
    await cartPage.addFirstItemToCart();
    await checkoutPage.goToCart();
    await checkoutPage.proceedToCheckout();
    await checkoutPage.fillCustomerInfo('Hemanshu', 'Shukla', '441001');
    await checkoutPage.finishCheckout();
    
    const message = await checkoutPage.getConfirmationMessage();
    expect(message).toContain('Thank you for your order');
  });

  test('Checkout without filling info should show error', async ({ page }) => {
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await cartPage.addFirstItemToCart();
    await checkoutPage.goToCart();
    await checkoutPage.proceedToCheckout();
    await page.click('[data-test="continue"]');
    
    const error = await page.textContent('[data-test="error"]');
    expect(error).toContain('First Name is required');
  });

});