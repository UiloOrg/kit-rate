import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('rate：点击评分', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);
  await captureStep(page, testInfo, '01-entry');

  await page.getByRole('slider', { name: '满意度' }).locator('.u-rate__star').nth(4).click();
  await expect(page.getByText('当前评分：5')).toBeVisible();
  await captureStep(page, testInfo, '02-rated');

  expect(errors).toEqual([]);
});
