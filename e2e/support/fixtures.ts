import { test as base, expect } from '@playwright/test';

// Every test also proves that the Content-Security-Policy blocked nothing and that no page script crashed.
export const test = base.extend<{ pageProblems: string[] }>({
  pageProblems: [async ({ page }, provide) => {
    const problems: string[] = [];
    page.on('console', (message) => {
      if (message.text().includes('Content Security Policy')) { problems.push(message.text()); }
    });
    page.on('pageerror', error => problems.push(error.message));
    await provide(problems);
    expect(problems).toEqual([]);
  }, { auto: true }],
});

export { expect };
