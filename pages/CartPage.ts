import { expect, type Page } from '@playwright/test';

export class CartPage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.getByRole('link', { name: 'cart', exact: true }).click();
    await expect(this.page).toHaveURL(/\/checkout$/);
  }

  async expectProduct(name: string, quantity: number, unitPrice: number) {
    const row = this.page.getByRole('row').filter({
      has: this.page.getByTestId('product-title').filter({ hasText: name }),
    });
    await expect(row).toHaveCount(1);
    await expect(row.getByTestId('product-title')).toHaveText(name);
    await expect(row.getByRole('spinbutton')).toHaveValue(String(quantity));
    await expect(row.getByTestId('product-price')).toHaveText(this.money(unitPrice));
    await expect(row.getByTestId('line-price')).toHaveText(this.money(unitPrice * quantity));
    await expect(this.page.getByTestId('cart-total')).toHaveText(this.money(unitPrice * quantity));
  }

  async removeProduct(name: string) {
    const row = this.page.getByRole('row').filter({ hasText: name });
    await row.getByRole('img', { includeHidden: true }).click();
  }

  async expectEmpty() {
    await expect(this.page.getByTestId('product-title')).toHaveCount(0);
    await expect(this.page.getByText(/The cart is empty|El carrito está vacío/)).toBeVisible();
    await expect(this.page.getByTestId('cart-quantity')).toBeHidden();
  }

  private money(cents: number) {
    return '$' + (cents / 100).toFixed(2);
  }
}
