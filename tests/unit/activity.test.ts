import { describe, expect, it } from 'vitest';
import {
  activityCountsFromProgress,
  buildActivityCalendar,
  calculateStreaks,
  localDateKey
} from '../../src/progress/activity';
import { createEmptyProgress } from '../../src/progress/progress';
import { createSummarySvg } from '../../src/progress/summary-export';

function localTimestamp(year: number, month: number, day: number, hour = 12): string {
  return new Date(year, month - 1, day, hour).toISOString();
}

describe('completion activity', () => {
  it('groups valid completed curriculum days by the learner local date', () => {
    const progress = {
      ...createEmptyProgress(),
      completedAtByDay: {
        'week-01-day-01': localTimestamp(2026, 8, 20, 9),
        'week-01-day-02': localTimestamp(2026, 8, 20, 18),
        'week-99-day-01': localTimestamp(2026, 8, 21)
      }
    };
    const valid = new Set(['week-01-day-01', 'week-01-day-02']);

    expect(activityCountsFromProgress(progress, valid)).toEqual({ '2026-08-20': 2 });
  });

  it('calculates the current run from today or yesterday and keeps the longest run', () => {
    const counts = {
      '2026-08-19': 1,
      '2026-08-20': 1,
      '2026-08-22': 2,
      '2026-08-23': 1
    };

    expect(calculateStreaks(counts, new Date(2026, 7, 23, 12))).toEqual({
      current: 2,
      longest: 2,
      activeDays: 4
    });
    expect(calculateStreaks(counts, new Date(2026, 7, 24, 12)).current).toBe(2);
    expect(calculateStreaks(counts, new Date(2026, 7, 25, 12)).current).toBe(0);
  });

  it('builds 52 Monday-first weeks and leaves future dates uncounted', () => {
    const today = new Date(2026, 7, 19, 12);
    const calendar = buildActivityCalendar({
      [localDateKey(today)]: 1,
      '2026-08-20': 4
    }, today);
    const days = calendar.weeks.flatMap((week) => week.days);

    expect(calendar.weeks).toHaveLength(52);
    expect(days).toHaveLength(364);
    expect(calendar.completionsInRange).toBe(1);
    expect(calendar.activeDaysInRange).toBe(1);
    expect(days.filter((day) => day.future)).toHaveLength(4);
    expect(calendar.months.length).toBeGreaterThanOrEqual(11);
  });
});

describe('summary SVG export', () => {
  it('escapes profile text and includes the activity snapshot', () => {
    const calendar = buildActivityCalendar({ '2026-08-23': 1 }, new Date(2026, 7, 23, 12));
    const svg = createSummarySvg({
      name: '<Maya & team>',
      targetRole: 'Frontend "developer"',
      completedDays: 8,
      totalDays: 98,
      currentStreak: 3,
      longestStreak: 5,
      activeDays: 7,
      questionAttempts: 18,
      calendar,
      generatedOn: '23 Aug 2026'
    });

    expect(svg).toContain('&lt;Maya &amp; team&gt;');
    expect(svg).toContain('Frontend &quot;developer&quot;');
    expect(svg).toContain('Current streak');
    expect(svg).toContain('8 / 98');
    expect(svg).not.toContain('<Maya & team>');
  });
});
