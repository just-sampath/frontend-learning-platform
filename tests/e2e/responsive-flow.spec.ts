import { join } from 'node:path';
import { expect, test, type Page } from '@playwright/test';
import { appEntryUrl, appUrl, installStaticPreviewData } from './static-preview';

const viewportMatrix = [
  { name: 'compact-390', width: 390, height: 844 },
  { name: 'compact-412', width: 412, height: 891 },
  { name: 'compact-420', width: 420, height: 933 },
  { name: 'slate-portrait', width: 800, height: 1280 },
  { name: 'slate-landscape', width: 1280, height: 800 },
  { name: 'scaled-workspace', width: 1280, height: 720 },
  { name: 'balanced-workspace', width: 1536, height: 864 },
  { name: 'wide-workspace', width: 1920, height: 950 }
] as const;

const captureDirectory = process.env.VISUAL_CAPTURE_DIR;

async function capture(page: Page, viewport: string, state: string) {
  if (!captureDirectory) return;
  await page.evaluate(() => new Promise<void>((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
  }));
  await page.screenshot({ path: join(captureDirectory, `${viewport}-${state}.png`), fullPage: false });
}

async function expectHealthyViewport(page: Page, label: string) {
  const dimensions = await page.evaluate(() => {
    const startX = window.scrollX;
    const startY = window.scrollY;
    window.scrollTo({ left: 10_000, top: startY, behavior: 'instant' });
    const pageScrollX = window.scrollX;
    window.scrollTo({ left: startX, top: startY, behavior: 'instant' });
    return {
      clientWidth: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
      pageScrollX,
      navigation: (() => {
        const element = document.querySelector<HTMLElement>('.main-nav');
        return element ? { clientWidth: element.clientWidth, scrollWidth: element.scrollWidth } : null;
      })(),
      containers: ['.reading-page', '.daily-map', '.table-scroll'].map((selector) => {
      const element = document.querySelector<HTMLElement>(selector);
      const bounds = element?.getBoundingClientRect();
      return element && bounds
        ? {
            selector,
            left: Math.round(bounds.left),
            right: Math.round(bounds.right),
            width: Math.round(bounds.width),
            scrollWidth: element.scrollWidth,
            overflowX: getComputedStyle(element).overflowX
          }
        : { selector };
      }),
      offenders: [...document.querySelectorAll<HTMLElement>('body *')]
      .map((element) => {
        const bounds = element.getBoundingClientRect();
        return {
          element: `${element.tagName.toLowerCase()}.${element.className}`,
          right: Math.round(bounds.right),
          width: Math.round(bounds.width),
          scrollWidth: element.scrollWidth,
          clientWidth: element.clientWidth
        };
      })
      .filter((item) => item.right > document.documentElement.clientWidth + 1)
      .sort((left, right) => right.right - left.right)
      .slice(0, 6)
    };
  });
  expect(dimensions.pageScrollX, `${label} scrolls the page horizontally: ${JSON.stringify({ scrollWidth: dimensions.scrollWidth, containers: dimensions.containers, offenders: dimensions.offenders })}`).toBe(0);
  if (dimensions.navigation) {
    expect(dimensions.navigation.scrollWidth, `${label} hides primary navigation items`).toBeLessThanOrEqual(dimensions.navigation.clientWidth + 1);
  }
  await expect(page.locator('#main-content')).toBeVisible();
}

async function checkVisibleCheckboxes(page: Page) {
  const checkboxes = await page.locator('#main-content input[type="checkbox"]:not(:disabled)').all();
  for (const checkbox of checkboxes) {
    if (await checkbox.isVisible()) await checkbox.setChecked(true);
  }
}

async function fillVisibleReflections(page: Page) {
  const fields = await page.locator('.reflection-form textarea, .reflection-form input:not([type="checkbox"])').all();
  for (const field of fields) {
    if (!await field.isVisible()) continue;
    const type = await field.getAttribute('type');
    await field.fill(type === 'number' ? '3' : 'Built the required slice, checked it, and recorded the remaining risk.');
  }
}

async function expectAtPageStart(page: Page, label: string) {
  await expect.poll(
    () => page.evaluate(() => window.scrollY),
    { message: `${label} did not open at the top` }
  ).toBeLessThanOrEqual(1);
}

test('complete learner flow stays usable across the responsive matrix', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop-chromium', 'The matrix runs once with its own viewport sizes.');
  test.setTimeout(240_000);

  await installStaticPreviewData(page);

  for (const viewport of viewportMatrix) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto(appEntryUrl);
    await page.evaluate(() => localStorage.clear());
    await page.reload();

    await expect(page.getByRole('heading', { name: 'Work on one day. Keep the full path nearby.' })).toBeVisible();
    await expectHealthyViewport(page, `${viewport.name} onboarding step 1`);
    await capture(page, viewport.name, '01-onboarding');

    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByRole('heading', { name: 'A working day has four stops.' })).toBeVisible();
    await expectHealthyViewport(page, `${viewport.name} onboarding step 2`);

    await page.getByRole('button', { name: 'Continue' }).click();
    await page.getByRole('checkbox', { name: /unfinished work stays/i }).check();
    await page.getByRole('button', { name: 'Open day 1' }).click();

    await expect(page.getByRole('heading', { name: 'Setup and the first valid webpage' })).toBeVisible();
    await expectHealthyViewport(page, `${viewport.name} learn step`);
    await capture(page, viewport.name, '02-learn');
    await checkVisibleCheckboxes(page);

    await page.getByRole('button', { name: 'Mini project' }).click();
    await expect(page.getByRole('heading', { name: 'Local Profile Card' })).toBeVisible();
    await expectHealthyViewport(page, `${viewport.name} mini project`);
    await checkVisibleCheckboxes(page);

    await page.getByRole('button', { name: 'Main project' }).click();
    await expect(page.getByRole('heading', { name: /AdminKit: today's slice/i })).toBeVisible();
    await expectHealthyViewport(page, `${viewport.name} main project`);
    await checkVisibleCheckboxes(page);

    await page.getByRole('button', { name: 'Check and reflect' }).click();
    await expect(page.getByRole('heading', { name: 'Check your understanding' })).toBeVisible();
    await expectHealthyViewport(page, `${viewport.name} review step`);
    await checkVisibleCheckboxes(page);
    await fillVisibleReflections(page);
    await capture(page, viewport.name, '03-review');

    await page.getByRole('link', { name: 'Roadmap', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'The sequence' })).toBeVisible();
    await expectHealthyViewport(page, `${viewport.name} roadmap`);
    await capture(page, viewport.name, '04-roadmap');

    await page.getByRole('button', { name: 'Chart', exact: true }).click();
    await expect(page.getByRole('list', { name: '14-week chart roadmap' })).toBeVisible();
    await expectHealthyViewport(page, `${viewport.name} chart roadmap`);
    await capture(page, viewport.name, '04b-roadmap-chart');

    await page.getByRole('button', { name: /View Week 2:/ }).click();
    const futurePreview = page.getByRole('region', { name: 'Week 2 day preview' });
    await expect(futurePreview).toBeVisible();
    await futurePreview.getByRole('button', { name: /Day 5:/ }).click();
    await expect(futurePreview.getByRole('heading', { name: 'Local Git and the AdminKit release candidate' })).toBeVisible();
    await expect(futurePreview.getByText('Preview only.')).toBeVisible();
    await expectHealthyViewport(page, `${viewport.name} future-day preview`);
    await capture(page, viewport.name, '04c-roadmap-preview');

    await page.getByRole('button', { name: /View Week 1:/ }).click();
    await expect(page.getByRole('region', { name: 'Week 1 day preview' })).toBeVisible();
    await page.getByRole('link', { name: 'Week overview', exact: true }).click();
    await expect(page.locator('.week-heading h1')).toBeVisible();
    await expectAtPageStart(page, `${viewport.name} week overview`);
    await expectHealthyViewport(page, `${viewport.name} week overview`);
    await capture(page, viewport.name, '05-week-overview');

    await page.getByRole('link', { name: 'Project requirements' }).click();
    await expect(page.getByRole('heading', { name: /Milestone 1/i })).toBeVisible();
    await expectAtPageStart(page, `${viewport.name} project requirements`);
    await expectHealthyViewport(page, `${viewport.name} project requirements`);
    await capture(page, viewport.name, '06-project-requirements');

    await page.getByRole('link', { name: 'Projects', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Main projects' })).toBeVisible();
    await expectHealthyViewport(page, `${viewport.name} projects`);
    await capture(page, viewport.name, '07-projects');

    await page.getByRole('link', { name: 'Interview', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Interview practice' })).toBeVisible();
    await page.getByRole('searchbox', { name: 'Find a topic or question ID' }).fill('Q001');
    await expect(page.getByText('1 question match')).toBeVisible();
    await expectHealthyViewport(page, `${viewport.name} interview bank`);
    await capture(page, viewport.name, '08-interview');

    await page.getByRole('link', { name: 'Guides', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Working guides' })).toBeVisible();
    await expectHealthyViewport(page, `${viewport.name} guides`);
    await page.locator('.guide-shelves a').first().click();
    await expect(page.locator('.guide-page')).toBeVisible();
    await expectHealthyViewport(page, `${viewport.name} guide reader`);
    await capture(page, viewport.name, '09-guide');

    await page.getByRole('link', { name: 'Settings', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Settings and progress' })).toBeVisible();
    await expectHealthyViewport(page, `${viewport.name} settings`);
    await capture(page, viewport.name, '10-settings');

    await page.goto(appUrl('#/today'));
    await page.getByRole('button', { name: 'Check and reflect' }).click();
    await expect(page.getByRole('button', { name: 'Review completion' })).toBeEnabled();
    await page.getByRole('button', { name: 'Review completion' }).click();
    await page.getByRole('button', { name: 'Mark day complete' }).click();
    await expect(page.getByRole('heading', { name: 'Meaningful content structure' })).toBeVisible();
    await expectHealthyViewport(page, `${viewport.name} next day`);

    await page.getByRole('link', { name: 'Summary', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Your progress' })).toBeVisible();
    await expect(page.getByRole('region', { name: 'Completion activity calendar' })).toBeVisible();
    await expect(page.locator('.summary-metric').filter({ hasText: 'Current streak' })).toContainText('1 day');
    const currentWeek = page.getByRole('region', { name: 'Your current week' });
    await expect(currentWeek).toContainText('1 / 7 days complete');
    await expect(currentWeek.locator('.week-day-status--done')).toHaveCount(1);
    await expect(currentWeek.locator('.week-day-status--next')).toHaveCount(1);
    await expectHealthyViewport(page, `${viewport.name} summary`);
    await capture(page, viewport.name, '11-summary');
  }
});
