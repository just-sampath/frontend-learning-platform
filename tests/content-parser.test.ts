// @vitest-environment node

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { bundleToArtifacts, compileCurriculum, parseWeekSelection } from '../scripts/content-parser.js';
import { generatedBundleSchema } from '../scripts/content-schema.js';
import { checkArtifacts, writeArtifactsAtomically } from '../scripts/output-writer.js';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourceRoot = path.join(projectRoot, 'content', 'handbook');
const temporaryDirectories: string[] = [];

describe('week selection', () => {
  it('accepts ranges, individual weeks, duplicates, and sorts the result', () => {
    expect(parseWeekSelection('2,1,4-6,5')).toEqual([1, 2, 4, 5, 6]);
  });

  it.each(['', '0', '4-2', 'one', '1,,2'])('rejects invalid selection %j', (selection) => {
    expect(() => parseWeekSelection(selection)).toThrow();
  });
});

describe('two-week curriculum compilation', () => {
  let bundle: ReturnType<typeof compileCurriculum>;

  beforeAll(() => {
    bundle = compileCurriculum({ sourceRoot, weekNumbers: [1, 2] });
  });

  afterAll(() => {
    for (const directory of temporaryDirectories) fs.rmSync(directory, { recursive: true, force: true });
  });

  it('passes the complete generated-data schema', () => {
    expect(generatedBundleSchema.safeParse(bundle).success).toBe(true);
  });

  it('produces the expected sample totals', () => {
    expect(bundle.manifest.selectedWeekNumbers).toEqual([1, 2]);
    expect(bundle.manifest.completeCurriculum).toBe(false);
    expect(bundle.manifest.totals).toMatchObject({
      weeks: 2,
      days: 14,
      dailyDocuments: 56,
      weekdayMiniProjects: 10,
      interviewQuestions: 40,
      fixtures: 2,
      orientationDocuments: 17
    });
    expect(Object.keys(bundle.manifest.sourcePathToDocumentId)).toHaveLength(77);
  });

  it('preserves week, project, daily-map, and day metadata', () => {
    const weekOne = bundle.weeks[0];
    expect(weekOne).toMatchObject({
      id: 'week-01',
      slug: 'week-01-web-foundations',
      number: 1,
      title: 'Development Setup, Semantic HTML, and CSS Foundations',
      mainProject: 'AdminKit',
      milestone: 'Milestone 1: semantic dashboard foundation'
    });
    expect(weekOne?.dailyMap).toHaveLength(7);
    expect(weekOne?.days).toHaveLength(7);
    expect(weekOne?.days[0]).toMatchObject({
      id: 'week-01-day-01',
      weekday: 'Monday',
      kind: 'weekday',
      title: 'Setup and the first valid webpage',
      miniProjectTitle: 'Local Profile Card',
      requiresDailyRetrospective: true
    });
    expect(weekOne?.days[5]?.kind).toBe('saturday');
    expect(weekOne?.days[6]?.kind).toBe('sunday');
    expect(weekOne?.weeklyQuestionIds).toEqual(['Q016', 'Q017', 'Q018', 'Q019', 'Q020']);
  });

  it('extracts reusable blocks, checklists, and stable completion IDs', () => {
    const dayOne = bundle.weeks[0]?.days[0];
    expect(dayOne?.documents.learn.blocks.map((block) => block.heading)).toContain('Interview questions');
    expect(dayOne?.documents.miniProject.checklists).toHaveLength(5);
    expect(dayOne?.documents.mainIntegration.checklists).toHaveLength(4);
    expect(dayOne?.completionChecklistIds).toHaveLength(9);
    expect(dayOne?.reflectionFields).toHaveLength(7);
    expect(dayOne?.reflectionFields.at(-1)?.label).toContain('Which tool or file-path action felt mysterious');
    expect(bundle.weeks[0]?.days[5]?.reflectionFields).toHaveLength(8);
    expect(bundle.weeks[0]?.days[6]?.reflectionFields).toHaveLength(13);

    const allChecklistIds = bundle.weeks.flatMap((week) => week.days.flatMap((day) => Object.values(day.documents)
      .flatMap((document) => document.checklists.map((item) => item.id))));
    expect(new Set(allChecklistIds).size).toBe(allChecklistIds.length);
  });

  it('resolves internal links and records whether their targets are part of the sample', () => {
    const dayOneLearn = bundle.weeks[0]?.days[0]?.documents.learn;
    const nextLink = dayOneLearn?.links.find((link) => link.href === 'mini-project.md');
    expect(nextLink).toMatchObject({
      kind: 'internal',
      targetExists: true,
      includedInBuild: true,
      resolvedSourcePath: 'week-01-web-foundations/day-01/mini-project.md'
    });

    const startHere = bundle.orientation.documents.find((document) => document.sourcePath === '00-orientation/start-here.md');
    const weekThreeLink = startHere?.links.find((link) => link.resolvedSourcePath?.startsWith('week-03-'));
    expect(weekThreeLink).toMatchObject({ kind: 'internal', targetExists: true, includedInBuild: false });

    const brokenLinks = [...bundle.orientation.documents, ...bundle.weeks.flatMap((week) => [
      week.overview,
      week.project,
      ...week.days.flatMap((day) => Object.values(day.documents))
    ])].flatMap((document) => document.links.filter((link) => !link.targetExists));
    expect(brokenLinks).toEqual([]);
  });

  it('builds a complete 40-question sample with matching answers and occurrences', () => {
    expect(bundle.interviewBank.questions.map((question) => question.id)).toEqual(
      Array.from({ length: 40 }, (_, index) => `Q${String(index + 1).padStart(3, '0')}`)
    );
    for (const question of bundle.interviewBank.questions) {
      expect(question.modelAnswerMarkdown.length).toBeGreaterThan(80);
      expect(question.occurrences.some((occurrence) => occurrence.role === 'question')).toBe(true);
      expect(question.occurrences.some((occurrence) => occurrence.role === 'answer')).toBe(true);
    }
    expect(bundle.interviewBank.questions[0]).toMatchObject({
      id: 'Q001',
      weekNumber: 1,
      prompt: 'What happens between saving index.html and seeing it in the browser?'
    });
  });

  it('includes only fixtures referenced by the selected weeks', () => {
    expect(bundle.fixtures.fixtures.map((fixture) => fixture.filename)).toEqual([
      'css-pr-tabindex.md',
      'overflow-360.html'
    ]);
    for (const fixture of bundle.fixtures.fixtures) {
      expect(fixture.referencedByDocumentIds.length).toBeGreaterThan(0);
      expect(fixture.content.length).toBeGreaterThan(100);
    }
  });

  it('is deterministic for identical source and selection', () => {
    const second = compileCurriculum({ sourceRoot, weekNumbers: [2, 1, 2] });
    expect(second.manifest.sourceDigest).toBe(bundle.manifest.sourceDigest);
    expect([...bundleToArtifacts(second)]).toEqual([...bundleToArtifacts(bundle)]);
  });

  it('writes atomically and detects stale or unexpected generated files', () => {
    const temporaryRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'frontend-content-test-'));
    temporaryDirectories.push(temporaryRoot);
    const outputRoot = path.join(temporaryRoot, 'data');
    const artifacts = bundleToArtifacts(bundle);
    writeArtifactsAtomically(outputRoot, artifacts);
    expect(checkArtifacts(outputRoot, artifacts)).toEqual([]);

    fs.appendFileSync(path.join(outputRoot, 'manifest.json'), ' ');
    fs.writeFileSync(path.join(outputRoot, 'unexpected.json'), '{}\n');
    expect(checkArtifacts(outputRoot, artifacts)).toEqual([
      'Generated file is stale: manifest.json',
      'Unexpected generated file: unexpected.json'
    ]);
  });

  it('rejects a requested week that is absent from the handbook', () => {
    expect(() => compileCurriculum({ sourceRoot, weekNumbers: [99] })).toThrow('Requested Week 99 does not exist');
  });
});
