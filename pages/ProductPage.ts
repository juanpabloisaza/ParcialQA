import type { Page } from '@playwright/test';

export class ProductPage {
  constructor(private readonly page: Page) {}
}
