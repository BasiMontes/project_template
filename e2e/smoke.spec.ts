import { newAccount, signOut, signUpAndConfirm } from './support/account';
import { expect, test } from './support/fixtures';

test.describe('smoke', { tag: '@smoke' }, () => {
  test('the app answers, with Supabase behind it and no cookie banner when nothing needs consent', async ({ page, request }) => {
    const health = await request.get('/api/health');
    await page.goto('/');

    expect(health.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.getByRole('region', { name: 'Cookie consent' })).toHaveCount(0);
  });

  test('a private page sends a visitor to sign in', async ({ page }) => {
    await page.goto('/account');

    await expect(page).toHaveURL('/login?next=%2Faccount');
  });

  test('a new person creates an account, stays signed in after a reload and signs out', async ({ page }) => {
    const account = newAccount();

    await signUpAndConfirm(page, account);
    await page.reload();
    await expect(page.getByText(account.email)).toBeVisible();
    await signOut(page);
    await page.goto('/account');

    await expect(page).toHaveURL('/login?next=%2Faccount');
  });
});
