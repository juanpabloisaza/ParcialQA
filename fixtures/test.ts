import { test as base } from '@playwright/test';
import { LoginPage, type User } from '../pages/LoginPage';
import { CatalogPage } from '../pages/CatalogPage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';

type Fixtures = {
  user: User;
  login: void;
  catalog: CatalogPage;
  product: ProductPage;
  cart: CartPage;
};

export const test = base.extend<Fixtures>({
  user: async ({}, use) => {
    const email = process.env.TOOLSHOP_EMAIL;
    const password = process.env.TOOLSHOP_PASSWORD;
    if (!email || !password) throw new Error('Faltan TOOLSHOP_EMAIL y TOOLSHOP_PASSWORD en .env');
    await use({ email, password });
  },

  login: [async ({ page, user }, use) => {
    await new LoginPage(page).signIn(user);
    await use();
  }, { auto: true }],

  catalog: async ({ page }, use) => { await use(new CatalogPage(page)); },
  product: async ({ page }, use) => { await use(new ProductPage(page)); },
  cart: async ({ page }, use) => { await use(new CartPage(page)); },
});
