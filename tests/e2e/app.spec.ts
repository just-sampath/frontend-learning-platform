import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { appUrl, installStaticPreviewData } from './static-preview';

const startedProgress = {
  version: 1,
  onboardingComplete: true,
  startedAt: '2026-08-23T10:00:00.000Z',
  updatedAt: '2026-08-23T10:00:00.000Z',
  completedDayIds: [],
  completedAtByDay: {},
  profile: { name: '', targetRole: 'Frontend developer' },
  stageByDay: {},
  checklist: {},
  questionAttempts: {},
  reflections: {}
};

async function expectNoSeriousAccessibilityViolations(page: Page) {
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  const serious = results.violations.filter((violation) => ['serious', 'critical'].includes(violation.impact ?? ''));
  expect(serious, serious.map((violation) => `${violation.id}: ${violation.help}`).join('\n')).toEqual([]);
}

test('onboarding explains the rule and passes an accessibility scan', async ({ page }) => {
  await installStaticPreviewData(page);
  await page.goto(appUrl());
  await expect(page.getByRole('heading', { name: 'Work on one day. Keep the full path nearby.' })).toBeVisible();
  await expectNoSeriousAccessibilityViolations(page);

  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByText('A working day has four stops.')).toBeVisible();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('button', { name: 'Open day 1' })).toBeDisabled();
  await page.getByRole('checkbox', { name: /unfinished work stays/i }).check();
  await page.getByRole('button', { name: 'Open day 1' }).click();

  await expect(page.getByRole('heading', { name: 'Setup and the first valid webpage' })).toBeVisible();
});

test.describe('started learner', () => {
  test.beforeEach(async ({ page }) => {
    await installStaticPreviewData(page);
    await page.addInitScript((progress) => {
      if (!localStorage.getItem('frontend-fieldbook:progress:v1')) {
        localStorage.setItem('frontend-fieldbook:progress:v1', JSON.stringify(progress));
      }
    }, startedProgress);
    await page.goto(appUrl());
  });

  test('keeps the active step after reload and blocks future days', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Setup and the first valid webpage' })).toBeVisible();
    await expectNoSeriousAccessibilityViolations(page);

    await page.getByRole('button', { name: 'Mini project' }).click();
    await expect(page.getByRole('heading', { name: 'Local Profile Card' })).toBeVisible();
    await page.reload();
    await expect(page.getByRole('heading', { name: 'Local Profile Card' })).toBeVisible();

    await page.getByRole('button', { name: 'Check and reflect' }).click();
    await expect(page.getByRole('heading', { name: 'Check your understanding' })).toBeVisible();
    await expectNoSeriousAccessibilityViolations(page);

    await page.goto(appUrl('#/day/week-01-day-02'));
    await expect(page.getByRole('heading', { name: 'Finish your current day first' })).toBeVisible();
  });

  test('primary pages remain usable without horizontal page overflow', async ({ page }) => {
    for (const link of ['Summary', 'Roadmap', 'Projects', 'Interview', 'Guides', 'Settings']) {
      await page.getByRole('link', { name: link, exact: true }).click();
      await expect(page.locator('#main-content')).toBeVisible();
      await expectNoSeriousAccessibilityViolations(page);

      if (link === 'Roadmap') {
        await expect(page.getByRole('link', { name: /Open Week/i })).toHaveCount(0);
        await page.getByRole('button', { name: 'Chart', exact: true }).click();
        await expect(page.getByRole('list', { name: '14-week chart roadmap' })).toBeVisible();
        await page.getByRole('button', { name: /View Week 2:/ }).click();
        await expect(page.getByRole('region', { name: 'Week 2 day preview' })).toBeVisible();
        await expectNoSeriousAccessibilityViolations(page);
      }

      if (link === 'Summary') {
        await expect(page.getByRole('heading', { name: 'Your progress' })).toBeVisible();
        await expect(page.getByRole('region', { name: 'Your current week' })).toContainText('0 / 7 days complete');
        await expect(page.getByRole('region', { name: 'Completion activity calendar' })).toBeVisible();
      }

      const pageOverflows = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
      expect(pageOverflows, `${link} page has horizontal overflow`).toBe(false);
    }
  });

  test('exports a progress backup', async ({ page }) => {
    await page.getByRole('link', { name: 'Settings', exact: true }).click();
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Export progress' }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe('frontend-fieldbook-progress.json');
  });

  test('exports a shareable summary SVG', async ({ page }) => {
    await page.getByRole('link', { name: 'Summary', exact: true }).click();
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Download summary image' }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/^frontend-fieldbook-summary-\d{4}-\d{2}-\d{2}\.svg$/);
  });
});
