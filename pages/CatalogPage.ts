import { expect, type Page } from '@playwright/test';

export class CatalogPage {
  constructor(private readonly page: Page) {}

  async openProduct(name: string) {
    await this.page.goto('/');
    const product = this.page.getByRole('link').filter({
      has: this.page.getByRole('heading', { name, exact: true }),
    });
    await expect(product).toBeVisible();
    await product.click();
    await expect(this.page.getByRole('heading', { name, exact: true })).toBeVisible();
  }
}
