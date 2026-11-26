import type { Page } from '@playwright/test';
import { expect } from '@playwright/test';
import { emailedLink } from './mailbox';

// Local throwaway accounts only: `scripts/e2e.ts` refuses any stack that is not on this machine.
export function newAccount() {
  return { email: `e2e-${crypto.randomUUID()}@example.test`, password: 'first-password-1' };
}

export type Account = ReturnType<typeof newAccount>;

export async function signUp(page: Page, { email, password }: Account) {
  await page.goto('/signup');
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password', { exact: true }).fill(password);
  await page.getByRole('button', { name: 'Create account' }).click();
  await expect(page.getByText('Check your email')).toBeVisible();
}

export async function signUpAndConfirm(page: Page, account: Account) {
  await signUp(page, account);
  await page.goto(await emailedLink({ address: account.email, count: 1 }));
  await expect(page).toHaveURL('/account');
}

export async function signIn(page: Page, { email, password }: Account) {
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password', { exact: true }).fill(password);
  await page.getByRole('button', { name: 'Sign in' }).click();
}

export async function signOut(page: Page) {
  await page.getByRole('button', { name: 'Sign out' }).click();
  await expect(page).toHaveURL('/login');
}
