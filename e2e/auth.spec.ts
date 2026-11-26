import { newAccount, signIn, signOut, signUp, signUpAndConfirm } from './support/account';
import { expect, test } from './support/fixtures';
import { emailedLink } from './support/mailbox';

// The local stack refuses a second email to the same address within a second.
const emailCooldown = 1100;

test('a wrong password is explained, and the right one returns to the requested page', async ({ page }) => {
  const account = newAccount();
  await signUpAndConfirm(page, account);
  await signOut(page);
  await page.goto('/account');

  await signIn(page, { ...account, password: 'wrong-password-0' });
  await expect(page.getByText('Wrong email or password.')).toBeVisible();
  await signIn(page, account);

  await expect(page).toHaveURL('/account');
});

test('signing in never leaves the app, whatever `next` says', async ({ page }) => {
  const account = newAccount();
  await signUpAndConfirm(page, account);
  await signOut(page);

  await page.goto(`/login?next=${encodeURIComponent('https://example.com/')}`);
  await signIn(page, account);

  await expect(page).toHaveURL('/account');
});

test('a forgotten password is replaced through the emailed link, which works once', async ({ page }) => {
  const account = newAccount();
  const replaced = { ...account, password: 'second-password-2' };
  await signUpAndConfirm(page, account);
  await signOut(page);
  await page.waitForTimeout(emailCooldown);

  await page.goto('/forgot-password');
  await page.getByLabel('Email').fill(account.email);
  await page.getByRole('button', { name: 'Send link' }).click();
  await expect(page.getByText('If an account exists')).toBeVisible();
  const link = await emailedLink({ address: account.email, count: 2 });
  await page.goto(link);
  await page.getByLabel('New password', { exact: true }).fill(replaced.password);
  await page.getByLabel('Repeat the new password').fill(replaced.password);
  await page.getByRole('button', { name: 'Save password' }).click();
  await expect(page.getByText('Password saved')).toBeVisible();

  await signIn(page, account);
  await expect(page.getByText('Wrong email or password.')).toBeVisible();
  await signIn(page, replaced);
  await expect(page).toHaveURL('/account');
  await signOut(page);
  await page.goto(link);
  await expect(page.getByText('That link is no longer valid.')).toBeVisible();
});

test('signing up again before confirming sends a new link that works', async ({ page }) => {
  const account = newAccount();
  await signUp(page, account);
  await emailedLink({ address: account.email, count: 1 });
  await page.waitForTimeout(emailCooldown);

  await signUp(page, account);
  await page.goto(await emailedLink({ address: account.email, count: 2 }));

  await expect(page).toHaveURL('/account');
});
