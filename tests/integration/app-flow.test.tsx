import { readFileSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { App } from '../../src/app/app';
import { clearRequestCache } from '../../src/content/data';
import { createEmptyProgress, PROGRESS_STORAGE_KEY } from '../../src/progress/progress';
import { ProgressProvider } from '../../src/progress/progress-context';

const files = new Map<string, unknown>([
  ['manifest.json', JSON.parse(readFileSync('public/data/manifest.json', 'utf8'))],
  ['interview-bank.json', JSON.parse(readFileSync('public/data/interview-bank.json', 'utf8'))],
  ['orientation.json', JSON.parse(readFileSync('public/data/orientation.json', 'utf8'))],
  ['fixtures.json', JSON.parse(readFileSync('public/data/fixtures.json', 'utf8'))],
  ['weeks/week-01.json', JSON.parse(readFileSync('public/data/weeks/week-01.json', 'utf8'))],
  ['weeks/week-02.json', JSON.parse(readFileSync('public/data/weeks/week-02.json', 'utf8'))]
]);

function mockContentFetch() {
  vi.stubGlobal('fetch', vi.fn(async (input: string | URL | Request) => {
    const file = String(input).split('data/')[1] ?? '';
    const value = files.get(file);
    return {
      ok: value !== undefined,
      status: value === undefined ? 404 : 200,
      json: async () => structuredClone(value)
    } as Response;
  }));
}

function renderApp() {
  return render(<ProgressProvider><App /></ProgressProvider>);
}

function seedStartedProgress() {
  const progress = {
    ...createEmptyProgress(),
    onboardingComplete: true,
    startedAt: '2026-08-23T10:00:00.000Z',
    updatedAt: '2026-08-23T10:00:00.000Z'
  };
  localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
}

beforeEach(() => {
  clearRequestCache();
  mockContentFetch();
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('beginner flow', () => {
  it('explains completion-based progression before opening day 1', async () => {
    const user = userEvent.setup();
    renderApp();

    expect(await screen.findByRole('heading', { name: 'Work on one day. Keep the full path nearby.' })).toBeVisible();
    await user.click(screen.getByRole('button', { name: 'Continue' }));
    expect(screen.getByRole('heading', { name: 'A working day has four stops.' })).toBeVisible();
    await user.click(screen.getByRole('button', { name: 'Continue' }));

    const start = screen.getByRole('button', { name: 'Open day 1' });
    expect(start).toBeDisabled();
    await user.click(screen.getByRole('checkbox', { name: /unfinished work stays/i }));
    await user.click(start);

    expect(await screen.findByRole('heading', { name: 'Setup and the first valid webpage' })).toBeVisible();
    expect(screen.getByRole('button', { name: /Learn/ })).toHaveAttribute('aria-current', 'step');
  });

  it('keeps day 1 current after a reload when it is unfinished', async () => {
    seedStartedProgress();
    const firstRender = renderApp();
    expect(await screen.findByRole('heading', { name: 'Setup and the first valid webpage' })).toBeVisible();

    firstRender.unmount();
    clearRequestCache();
    renderApp();
    expect(await screen.findByRole('heading', { name: 'Setup and the first valid webpage' })).toBeVisible();
  });

  it('opens day 2 only after every day 1 gate passes', async () => {
    seedStartedProgress();
    const user = userEvent.setup();
    renderApp();
    await screen.findByRole('heading', { name: 'Setup and the first valid webpage' });

    await user.click(screen.getByRole('button', { name: 'Done with this step' }));
    for (const checkbox of screen.getAllByRole('checkbox')) await user.click(checkbox);

    await user.click(screen.getByRole('button', { name: 'Done with this step' }));
    for (const checkbox of screen.getAllByRole('checkbox')) await user.click(checkbox);

    await user.click(screen.getByRole('button', { name: 'Done with this step' }));
    const questions = screen.getAllByText(/I answered this aloud before checking/).map((text) => text.closest('label'));
    for (const label of questions) {
      if (label) await user.click(within(label).getByRole('checkbox'));
    }

    const requiredFields = screen.getAllByText('Needed to close the day').map((text) => text.closest('label'));
    for (const [index, label] of requiredFields.entries()) {
      if (label) await user.type(within(label).getByRole('textbox'), `Reflection ${index + 1}`);
    }

    expect(screen.getByText('9 / 9')).toBeVisible();
    expect(screen.getAllByText('3 / 3')).toHaveLength(2);
    await user.click(screen.getByRole('button', { name: 'Review completion' }));
    await user.click(screen.getByRole('button', { name: 'Mark day complete' }));

    expect(await screen.findByRole('heading', { name: 'Meaningful content structure' })).toBeVisible();
    const stored = JSON.parse(localStorage.getItem(PROGRESS_STORAGE_KEY) ?? '{}') as {
      completedAtByDay?: Record<string, string>;
    };
    expect(stored.completedAtByDay?.['week-01-day-01']).toMatch(/^\d{4}-\d{2}-\d{2}T/);
  });

  it('keeps a completed day review read-only', async () => {
    const progress = {
      ...createEmptyProgress(),
      onboardingComplete: true,
      startedAt: '2026-08-23T10:00:00.000Z',
      updatedAt: '2026-08-23T10:00:00.000Z',
      completedDayIds: ['week-01-day-01'],
      stageByDay: { 'week-01-day-01': 1 }
    };
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    window.location.hash = '#/day/week-01-day-01';
    const user = userEvent.setup();
    renderApp();

    expect(await screen.findByRole('heading', { name: 'Local Profile Card' })).toBeVisible();
    for (const checkbox of screen.getAllByRole('checkbox')) expect(checkbox).toBeDisabled();

    await user.click(screen.getByRole('button', { name: 'Check and reflect' }));
    for (const checkbox of screen.getAllByRole('checkbox')) expect(checkbox).toBeDisabled();
    for (const textbox of screen.getAllByRole('textbox')) expect(textbox).toBeDisabled();
  });

  it('previews future weeks and days in both roadmap layouts without exposing the old row action', async () => {
    seedStartedProgress();
    window.location.hash = '#/roadmap';
    const user = userEvent.setup();
    renderApp();

    expect(await screen.findByRole('heading', { name: 'The sequence' })).toBeVisible();
    expect(screen.queryByRole('link', { name: /Open Week/i })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /View Week 2:/i }));
    const preview = await screen.findByRole('region', { name: 'Week 2 day preview' });
    const weekTwo = files.get('weeks/week-02.json') as { days: Array<{ title: string }>; dailyMap: Array<{ learning: string }> };
    const fifthDay = weekTwo.days[4];
    const fifthRow = weekTwo.dailyMap[4];

    expect(fifthDay).toBeDefined();
    expect(fifthRow).toBeDefined();
    await user.click(within(preview).getByRole('button', { name: new RegExp(`Day 5: ${fifthDay?.title ?? ''}`, 'i') }));
    expect(within(preview).getByRole('heading', { name: fifthDay?.title ?? '' })).toBeVisible();
    expect(within(preview).getAllByText(fifthRow?.learning ?? '').length).toBeGreaterThan(0);
    expect(within(preview).getByText('Preview only.')).toBeVisible();

    await user.click(screen.getByRole('button', { name: 'Chart' }));
    expect(screen.getByRole('button', { name: 'Chart' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('list', { name: '14-week chart roadmap' })).toBeVisible();
    expect(screen.getByRole('region', { name: 'Week 2 day preview' })).toBeVisible();
  });

  it('saves learner profile details from the summary page', async () => {
    seedStartedProgress();
    window.location.hash = '#/summary';
    const user = userEvent.setup();
    renderApp();

    expect(await screen.findByRole('heading', { name: 'Your progress' })).toBeVisible();
    const primaryLinks = within(screen.getByRole('navigation', { name: 'Primary navigation' }))
      .getAllByRole('link')
      .map((link) => link.textContent);
    expect(primaryLinks).toEqual(['Today', 'Roadmap', 'Projects', 'Interview', 'Guides', 'Summary']);
    expect(screen.getByRole('heading', { name: 'Start with Week 1, Day 1' })).toBeVisible();
    const currentWeek = screen.getByRole('region', { name: 'Your current week' });
    expect(within(currentWeek).getByText(/Week 1: Development Setup/)).toBeVisible();
    expect(within(currentWeek).getByText('0 / 7 days complete')).toBeVisible();
    expect(within(within(currentWeek).getByRole('list', { name: 'Week 1 progress' })).getAllByRole('listitem')).toHaveLength(7);
    expect(within(currentWeek).getByRole('link', { name: 'View Week 1 plan' })).toHaveAttribute('href', '#/week/week-01');
    expect(within(currentWeek).getByRole('link', { name: 'View requirements' })).toHaveAttribute('href', '#/project/week-01');
    expect(screen.getByText('Project milestones').closest('.summary-metric')).toHaveTextContent('0 / 14');
    expect(screen.getByText('No completion dates yet')).toBeVisible();
    const activityHelp = screen.getByText('How activity and streaks work').closest('details');
    expect(activityHelp).not.toHaveAttribute('open');
    await user.click(screen.getByText('How activity and streaks work'));
    expect(activityHelp).toHaveAttribute('open');
    await user.click(screen.getByRole('button', { name: 'Edit profile' }));
    await user.type(screen.getByRole('textbox', { name: 'Name' }), 'Maya Rao');
    const role = screen.getByRole('textbox', { name: 'Target role' });
    await user.clear(role);
    await user.type(role, 'React developer');
    await user.click(screen.getByRole('button', { name: 'Save profile' }));

    expect(screen.getByRole('heading', { name: 'Maya Rao' })).toBeVisible();
    expect(screen.getByText('React developer')).toBeVisible();
    const stored = JSON.parse(localStorage.getItem(PROGRESS_STORAGE_KEY) ?? '{}') as {
      profile?: { name: string; targetRole: string };
    };
    expect(stored.profile).toEqual({ name: 'Maya Rao', targetRole: 'React developer' });
  });

  it('shows the final milestone when the curriculum is complete', async () => {
    const manifest = files.get('manifest.json') as { weeks: Array<{ id: string }> };
    const completedDayIds = manifest.weeks.flatMap((week) =>
      Array.from({ length: 7 }, (_, index) => `${week.id}-day-${String(index + 1).padStart(2, '0')}`)
    );
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify({
      ...createEmptyProgress(),
      onboardingComplete: true,
      completedDayIds
    }));
    window.location.hash = '#/summary';
    renderApp();

    expect(await screen.findByRole('heading', { name: 'Curriculum complete' })).toBeVisible();
    const currentWeek = screen.getByRole('region', { name: 'Your current week' });
    expect(within(currentWeek).getByText(/Week 14:/)).toBeVisible();
    expect(within(currentWeek).getByText('7 / 7 days complete')).toBeVisible();
    expect(within(currentWeek).getAllByText('Done')).toHaveLength(7);
    expect(screen.getByText('Project milestones').closest('.summary-metric')).toHaveTextContent('14 / 14');
  });
});
