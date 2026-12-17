import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('rate：点击、半星、悬停、键盘与状态', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?coverage=1');
  const scope = page.locator('#coverage');
  await expect(scope).toBeVisible();
  await captureStep(page, testInfo, '01-entry', { selector: '#coverage' });

  const controlled = scope.getByRole('slider', { name: '覆盖受控评分' });
  await expect(controlled).toHaveAttribute('aria-valuenow', '3');
  await expect(controlled.locator('.u-rate__value')).toHaveText('3');

  const fifthStar = controlled.locator('.u-rate__star').nth(4);
  const fifthFill = fifthStar.locator('.u-rate__fill');
  await expect
    .poll(() => fifthFill.evaluate((element) => (element as HTMLElement).style.width))
    .toBe('0%');
  await fifthStar.hover();
  await expect
    .poll(() => fifthFill.evaluate((element) => (element as HTMLElement).style.width))
    .toBe('100%');
  const viewport = page.viewportSize();
  await page.mouse.move((viewport?.width ?? 1280) - 5, (viewport?.height ?? 720) - 5);
  await expect
    .poll(() => fifthFill.evaluate((element) => (element as HTMLElement).style.width))
    .toBe('0%');

  await controlled.locator('.u-rate__star').nth(3).click();
  await expect(controlled).toHaveAttribute('aria-valuenow', '4');
  await expect(controlled.locator('.u-rate__value')).toHaveText('4');
  await expect(scope.locator('#cov-score')).toHaveText('4');
  await expect(scope.locator('#cov-change')).toHaveText('4');

  const half = scope.getByRole('slider', { name: '覆盖半星评分' });
  await expect(half).toHaveAttribute('aria-valuenow', '2.5');
  await half.locator('.u-rate__star').nth(4).scrollIntoViewIfNeeded();
  const box = await half.locator('.u-rate__star').nth(4).boundingBox();
  expect(box).not.toBeNull();
  if (box) {
    await page.mouse.click(box.x + box.width * 0.2, box.y + box.height / 2);
    await expect(half).toHaveAttribute('aria-valuenow', '4.5');
    await page.mouse.click(box.x + box.width * 0.8, box.y + box.height / 2);
    await expect(half).toHaveAttribute('aria-valuenow', '5');
  }

  await controlled.focus();
  await expect(controlled).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(controlled).toHaveAttribute('aria-valuenow', '5');
  await page.keyboard.press('ArrowUp');
  await expect(controlled).toHaveAttribute('aria-valuenow', '5');
  await page.keyboard.press('ArrowLeft');
  await expect(controlled).toHaveAttribute('aria-valuenow', '4');
  await page.keyboard.press('ArrowDown');
  await expect(controlled).toHaveAttribute('aria-valuenow', '3');
  await page.keyboard.press('Home');
  await expect(controlled).toHaveAttribute('aria-valuenow', '0');
  await page.keyboard.press('End');
  await expect(controlled).toHaveAttribute('aria-valuenow', '5');

  await half.focus();
  await page.keyboard.press('ArrowLeft');
  await expect(half).toHaveAttribute('aria-valuenow', '4.5');
  await page.keyboard.press('ArrowRight');
  await expect(half).toHaveAttribute('aria-valuenow', '5');
  await page.keyboard.press('Home');
  await expect(half).toHaveAttribute('aria-valuenow', '0');
  await page.keyboard.press('End');
  await expect(half).toHaveAttribute('aria-valuenow', '5');

  const disabled = scope.getByRole('slider', { name: '覆盖禁用评分' });
  await disabled.locator('.u-rate__star').nth(4).hover();
  await disabled.locator('.u-rate__star').nth(4).click();
  await expect(disabled).toHaveAttribute('aria-valuenow', '3');

  const readonly = scope.getByRole('slider', { name: '覆盖只读评分' });
  await readonly.locator('.u-rate__star').nth(0).click();
  await expect(readonly).toHaveAttribute('aria-valuenow', '4.5');
  await readonly.focus();
  await page.keyboard.press('ArrowRight');
  await expect(readonly).toHaveAttribute('aria-valuenow', '4.5');

  const maxRate = scope.getByRole('slider', { name: '覆盖十分制评分' });
  await expect(maxRate).toHaveAttribute('aria-valuemax', '10');
  await expect(maxRate).toHaveAttribute('aria-valuenow', '7');
  await maxRate.locator('.u-rate__star').nth(9).click();
  await expect(maxRate).toHaveAttribute('aria-valuenow', '10');
  await expect(maxRate.locator('.u-rate__value')).toHaveText('10');
  await captureStep(page, testInfo, '02-interactions', { selector: '#coverage' });
  expect(errors).toEqual([]);
});
