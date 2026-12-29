import { test } from '@playwright/test';

// SCREENSHOTS=1 npm test refreshes the pictures in docs/.
test.skip(process.env.SCREENSHOTS !== '1', 'screenshots only on request');

test('screenshots', async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 800 });
  await page.goto('/');
  await page.screenshot({ path: 'docs/home.png' });
  await page.screenshot({ path: 'docs/full.jpg', fullPage: true, quality: 80 });
  const opener = page.getByRole('button', { name: 'Contact Us' });
  if (await opener.count()) await opener.click();
  else await page.locator('#contact-form').scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  await page.screenshot({ path: 'docs/contact.png' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.screenshot({ path: 'docs/phone.png' });
});
