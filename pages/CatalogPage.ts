import type { Page } from '@playwright/test';

export class CatalogPage {
  constructor(private readonly page: Page) {}
}
