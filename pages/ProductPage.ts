import { expect, type Page } from '@playwright/test';

export class ProductPage {
  constructor(private readonly page: Page) {}

  async unitPriceInCents() {
    const price = await this.page.getByTestId('unit-price').innerText();
    return Math.round(Number(price.replace(/[^0-9.]/g, '')) * 100);
  }

  async addToCart(quantity: number) {
    await this.page.getByRole('spinbutton', { name: 'Quantity', exact: true }).fill(String(quantity));
    await this.page.getByTestId('add-to-cart').click();
    await expect(this.page.getByRole('alert')).toContainText(/Product added to shopping cart|Producto añadido al carrito/);
  }

  async expectCartCount(quantity: number) {
    await expect(this.page.getByTestId('cart-quantity')).toHaveText(String(quantity));
  }
}
