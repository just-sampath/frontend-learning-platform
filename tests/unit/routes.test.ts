import { describe, expect, it } from 'vitest';
import { parseHash, routeHref } from '../../src/navigation/routes';

describe('hash routes', () => {
  it('parses the main pages', () => {
    expect(parseHash('#/today')).toEqual({ page: 'today' });
    expect(parseHash('#/summary')).toEqual({ page: 'summary' });
    expect(parseHash('#/roadmap')).toEqual({ page: 'roadmap' });
    expect(parseHash('#/interview?week=1')).toEqual({ page: 'interview' });
  });

  it('parses and encodes resource identifiers', () => {
    const route = { page: 'fixture', filename: 'example file.md' } as const;
    expect(routeHref(route)).toBe('#/fixture/example%20file.md');
    expect(parseHash(routeHref(route))).toEqual(route);
  });

  it('falls back to today for malformed routes', () => {
    expect(parseHash('#/day')).toEqual({ page: 'today' });
    expect(parseHash('#/unknown/place')).toEqual({ page: 'today' });
  });
});
