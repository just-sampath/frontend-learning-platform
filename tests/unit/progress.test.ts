import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { manifestSchema, weekSchema } from '../../scripts/content-schema';
import {
  createEmptyProgress,
  completedDayCount,
  dayCompletionStatus,
  firstIncompleteDayId,
  isDayUnlocked,
  parseProgressImport,
  parseStoredProgress,
  requiredReflectionIds,
  serializeProgress
} from '../../src/progress/progress';

const manifest = manifestSchema.parse(JSON.parse(readFileSync('public/data/manifest.json', 'utf8')));
const weekOne = weekSchema.parse(JSON.parse(readFileSync('public/data/weeks/week-01.json', 'utf8')));

describe('completion-based progress', () => {
  it('keeps the first unfinished day current without consulting a date', () => {
    const progress = createEmptyProgress();
    expect(firstIncompleteDayId(manifest, progress)).toBe('week-01-day-01');

    progress.completedDayIds = ['week-01-day-01', 'week-01-day-02'];
    expect(firstIncompleteDayId(manifest, progress)).toBe('week-01-day-03');
  });

  it('unlocks completed days and the first incomplete day only', () => {
    const progress = { ...createEmptyProgress(), completedDayIds: ['week-01-day-01'] };
    expect(isDayUnlocked(manifest, progress, 'week-01-day-01')).toBe(true);
    expect(isDayUnlocked(manifest, progress, 'week-01-day-02')).toBe(true);
    expect(isDayUnlocked(manifest, progress, 'week-01-day-03')).toBe(false);
  });

  it('does not count duplicate or out-of-build day IDs', () => {
    const progress = {
      ...createEmptyProgress(),
      completedDayIds: ['week-01-day-01', 'week-01-day-01', 'week-99-day-99']
    };
    expect(completedDayCount(manifest, progress)).toBe(1);
  });

  it('requires the pass checklist, question attempts, and core reflections', () => {
    const day = weekOne.days[0];
    expect(day).toBeDefined();
    if (!day) return;

    const progress = createEmptyProgress();
    expect(dayCompletionStatus(day, progress).ready).toBe(false);

    for (const id of day.completionChecklistIds) progress.checklist[id] = true;
    for (const id of day.questionIds) progress.questionAttempts[id] = { attempted: true, notes: '' };
    for (const id of requiredReflectionIds(day)) progress.reflections[id] = 'Recorded.';

    expect(dayCompletionStatus(day, progress)).toMatchObject({
      ready: true,
      checklistDone: 9,
      questionsDone: 3,
      reflectionsDone: 3
    });
  });

  it('selects three useful weekly reflection gates on Sunday', () => {
    const sunday = weekOne.days[6];
    expect(sunday).toBeDefined();
    if (!sunday) return;
    const labels = sunday.reflectionFields
      .filter((field) => requiredReflectionIds(sunday).includes(field.id))
      .map((field) => field.label);
    expect(labels).toEqual([
      'What can I now build without a tutorial?',
      'Where did time exceed the plan?',
      "What is next week's first 20-minute action?"
    ]);
  });
});

describe('progress file safety', () => {
  it('falls back cleanly when local storage contains invalid data', () => {
    expect(parseStoredProgress('{not-json')).toEqual(createEmptyProgress());
    expect(parseStoredProgress(JSON.stringify({ version: 99 }))).toEqual(createEmptyProgress());
  });

  it('round trips an exported progress file', () => {
    const progress = {
      ...createEmptyProgress(),
      onboardingComplete: true,
      startedAt: '2026-08-23T10:00:00.000Z',
      updatedAt: '2026-08-23T10:05:00.000Z'
    };
    expect(parseProgressImport(serializeProgress(progress))).toEqual(progress);
  });

  it('adds activity and profile defaults to an older version 1 backup', () => {
    const { completedAtByDay: _completedAtByDay, profile: _profile, ...legacy } = createEmptyProgress();
    const parsed = parseProgressImport(JSON.stringify(legacy));

    expect(parsed.completedAtByDay).toEqual({});
    expect(parsed.profile).toEqual({ name: '', targetRole: 'Frontend developer' });
  });

  it('rejects a file from another schema version', () => {
    expect(() => parseProgressImport('{"version":2}')).toThrow();
  });
});
