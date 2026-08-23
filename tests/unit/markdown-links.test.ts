import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { manifestSchema, orientationSchema, weekSchema } from '../../scripts/content-schema';
import { documentLinkHref } from '../../src/components/markdown-view';

const manifest = manifestSchema.parse(JSON.parse(readFileSync('public/data/manifest.json', 'utf8')));
const orientation = orientationSchema.parse(JSON.parse(readFileSync('public/data/orientation.json', 'utf8')));
const weekOne = weekSchema.parse(JSON.parse(readFileSync('public/data/weeks/week-01.json', 'utf8')));

describe('document links', () => {
  it('keeps external reading links external', () => {
    const document = weekOne.days[0]?.documents.learn ?? null;
    const href = 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Dealing_with_files';
    expect(documentLinkHref(document, manifest, href)).toBe(href);
  });

  it('maps handbook links to app routes', () => {
    const root = orientation.documents.find((document) => document.id === 'doc-readme') ?? null;
    expect(documentLinkHref(root, manifest, '00-orientation/recovery.md')).toBe(
      '#/guide/doc-00-orientation-recovery'
    );

    const learn = weekOne.days[0]?.documents.learn ?? null;
    expect(documentLinkHref(learn, manifest, 'mini-project.md')).toBe('#/day/week-01-day-01');
  });

  it('returns null for a missing internal target', () => {
    const document = weekOne.days[0]?.documents.learn ?? null;
    expect(documentLinkHref(document, manifest, 'missing.md')).toBeNull();
  });
});
