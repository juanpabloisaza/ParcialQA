import { expect, type Page } from '@playwright/test';

export type User = { email: string; password: string };

export class LoginPage {
  constructor(private readonly page: Page) {}

  async signIn(user: User) {
    await this.page.goto('/auth/login');
    await this.page.getByTestId('email').fill(user.email);
    await this.page.getByTestId('password').fill(user.password);
    await this.page.getByTestId('login-submit').click();
    await expect(this.page).toHaveURL(/\/account$/);
    await expect(this.page.getByTestId('nav-menu')).toContainText('Juan Pablo');
  }
}
