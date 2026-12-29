import { expect, test } from '@playwright/test';

const EMAIL_API = '**/api.emailjs.com/**';

// Never let a test send a real email.
test.beforeEach(async ({ page }) => {
  await page.route(EMAIL_API, (route) => route.fulfill({ status: 200, body: 'OK' }));
});

for (const width of [1200, 390]) {
  test(`loads cleanly at ${width}px`, async ({ page, baseURL }) => {
    const problems = [];
    page.on('pageerror', (e) => problems.push(e.message));
    page.on('console', (m) => m.type() === 'error' && problems.push(m.text()));
    page.on('response', (r) => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));
    page.on('request', (r) => !r.url().startsWith(baseURL) && !r.url().startsWith('data:') && problems.push(`external ${r.url()}`));
    await page.setViewportSize({ width, height: 850 });
    await page.goto('/');
    await expect(page.locator('#year')).toHaveText(String(new Date().getFullYear()));
    for (const img of await page.locator('img').all()) {
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate((i) => i.naturalWidth)).toBeGreaterThan(0);
    }
    expect(await page.$$eval('img:not([alt])', (imgs) => imgs.map((i) => i.src))).toEqual([]);
    expect(await page.$$eval('input:not([type=submit]), textarea', (fields) =>
      fields.filter((f) => !f.labels?.length && !f.getAttribute('aria-label')).map((f) => f.outerHTML))).toEqual([]);
    for (const hash of await page.$$eval('a[href^="#"]', (a) => a.map((x) => x.getAttribute('href')).filter((h) => h.length > 1))) {
      await expect(page.locator(hash)).toHaveCount(1);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    expect(problems).toEqual([]);
  });
}

test('the phone menu opens, jumps to a section and closes', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 850 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Toggle navigation' }).click();
  const link = page.locator('#main-nav .nav-link').nth(1);
  const hash = await link.getAttribute('href');
  await link.click();
  await expect(page).toHaveURL(new RegExp(`${hash}$`));
  await expect(page.locator('#navbarCollapse')).not.toHaveClass(/show/);
});

async function openForm(page) {
  await page.goto('/');
  const opener = page.getByRole('button', { name: 'Contact Us' });
  if (await opener.count()) await opener.click();
  const form = page.locator('#contact-form');
  await expect(form).toBeVisible();
  return form;
}

async function fill(form, name, email, message) {
  await form.getByLabel('Name').fill(name);
  await form.getByLabel('Email').fill(email);
  await form.getByLabel('Message').fill(message);
}

test('invalid or blank input sends nothing', async ({ page }) => {
  let sent = 0;
  page.on('request', (r) => r.url().includes('emailjs.com') && sent++);
  const form = await openForm(page);
  const submit = page.locator('#submit');
  await submit.click();
  await fill(form, 'R2D2', 'a@example.com', 'Hi');
  await submit.click();
  await fill(form, 'Ada', 'not-an-email', 'Hi');
  await submit.click();
  await fill(form, 'Ada', 'ada@gmail', 'Hi');
  await submit.click();
  await fill(form, 'Ada', 'a@example.com', '   ');
  await submit.click();
  expect(sent).toBe(0);
});

test('a valid message is sent once and confirmed', async ({ page }) => {
  const bodies = [];
  page.on('request', (r) => r.url().includes('emailjs.com') && bodies.push(r.postDataJSON()));
  const form = await openForm(page);
  await fill(form, 'Ada', 'ada@example.com', 'Hello there');
  await page.locator('#submit').click();
  await expect(page.locator('#submitText')).toContainText('sent');
  await expect(page.locator('#submitText')).toBeVisible();
  expect(bodies).toHaveLength(1);
  expect(bodies[0].template_params).toMatchObject({ name: 'Ada', from_name: 'ada@example.com', message: 'Hello there' });
  await expect(form.getByLabel('Name')).toHaveValue('');
});

test('a failed send says so and allows another try', async ({ page }) => {
  await page.route(EMAIL_API, (route) => route.fulfill({ status: 500, body: 'no' }));
  const form = await openForm(page);
  await fill(form, 'Ada', 'ada@example.com', 'Hello there');
  await page.locator('#submit').click();
  await expect(page.locator('#submitText')).toContainText('Cannot send');
  await expect(page.locator('#submit')).toBeEnabled();
});

test('the menu highlights the section on screen', async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 800 });
  await page.goto('/');
  const link = page.locator('#main-nav .nav-link').nth(1);
  const hash = await link.getAttribute('href');
  await page.locator(hash).evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));
  await expect(link).toHaveClass(/active/);
});

test('an invalid retry clears the earlier result', async ({ page }) => {
  const form = await openForm(page);
  await fill(form, 'Ada', 'ada@example.com', 'Hello there');
  await page.locator('#submit').click();
  await expect(page.locator('#submitText')).toContainText('sent');
  await page.locator('#submit').click();
  await expect(page.locator('#submitText')).toHaveText('');
});

test('the dialog closes with Escape and forgets the old result', async ({ page }) => {
  const form = await openForm(page);
  const dialog = page.getByRole('dialog', { name: 'Contact Us' });
  await expect(dialog).toBeFocused();
  await fill(form, 'Ada', 'ada@example.com', 'Hello there');
  await page.locator('#submit').click();
  await expect(page.locator('#submitText')).toContainText('sent');
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(page.locator('#submitText')).toHaveText('');
});
