import { expect, test } from '@playwright/test';

const expectedVersion =
  process.env.VITE_APP_VERSION || process.env.APP_VERSION || '1';

test.describe('Jenkins Tutorial App', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('page title contains "Learn Jenkins"', async ({ page }) => {
    await expect(page).toHaveTitle(/Learn Jenkins/);
  });

  test('link with accessible name "Learn Jenkins on Udemy" exists', async ({
    page,
  }) => {
    const link = page.getByRole('link', { name: 'Learn Jenkins on Udemy' });
    await expect(link).toBeVisible();
  });

  test('displays the expected application version', async ({ page }) => {
    await expect(
      page.getByText(`Application version: ${expectedVersion}`, { exact: true }),
    ).toBeVisible();
  });
});
