#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { bundleToArtifacts, compileCurriculum, ContentCompilerError, parseWeekSelection } from './content-parser.js';
import { manifestSchema } from './content-schema.js';
import { checkArtifacts, writeArtifactsAtomically } from './output-writer.js';

interface CliOptions {
  sourceRoot: string;
  outputRoot: string;
  weekNumbers?: number[];
  current: boolean;
  check: boolean;
  dryRun: boolean;
  help: boolean;
}

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const usage = `Content compiler

Usage:
  npm run content:build
  npm run content:build:sample
  node --import tsx scripts/build-content.ts [options]

Options:
  --weeks <selection>  Comma-separated weeks and ranges, for example 1-2 or 1,3-5
  --current            Use the week selection in the existing output manifest
  --source <path>      Handbook root, default: content/handbook
  --output <path>      Generated-data root, default: public/data
  --check              Compare generated data with source without writing
  --dry-run            Parse and validate without reading or writing output
  --help                Show this help
`;

const requireValue = (args: string[], index: number, flag: string): string => {
  const value = args[index + 1];
  if (!value || value.startsWith('--')) throw new Error(`${flag} requires a value`);
  return value;
};

export const parseCliOptions = (args: string[]): CliOptions => {
  let sourceRoot = path.join(projectRoot, 'content', 'handbook');
  let outputRoot = path.join(projectRoot, 'public', 'data');
  let weekNumbers: number[] | undefined;
  let current = false;
  let check = false;
  let dryRun = false;
  let help = false;

  for (let index = 0; index < args.length; index += 1) {
    const argument = args[index];
    if (argument === '--weeks') {
      weekNumbers = parseWeekSelection(requireValue(args, index, argument));
      index += 1;
    } else if (argument === '--current') {
      current = true;
    } else if (argument === '--source') {
      sourceRoot = path.resolve(projectRoot, requireValue(args, index, argument));
      index += 1;
    } else if (argument === '--output') {
      outputRoot = path.resolve(projectRoot, requireValue(args, index, argument));
      index += 1;
    } else if (argument === '--check') {
      check = true;
    } else if (argument === '--dry-run') {
      dryRun = true;
    } else if (argument === '--help') {
      help = true;
    } else {
      throw new Error(`Unknown argument: ${argument}`);
    }
  }
  if (check && dryRun) throw new Error('--check and --dry-run cannot be used together');
  if (current && weekNumbers) throw new Error('--current and --weeks cannot be used together');
  return { sourceRoot, outputRoot, ...(weekNumbers ? { weekNumbers } : {}), current, check, dryRun, help };
};

const weeksFromExistingManifest = (outputRoot: string): number[] => {
  const manifestPath = path.join(outputRoot, 'manifest.json');
  const manifest = manifestSchema.parse(JSON.parse(fs.readFileSync(manifestPath, 'utf8')));
  return manifest.selectedWeekNumbers;
};

const summary = (options: CliOptions, bundle: ReturnType<typeof compileCurriculum>, mode: string): string => [
  `Content ${mode} passed.`,
  `Weeks: ${bundle.manifest.selectedWeekNumbers.join(', ')}`,
  `Days: ${bundle.manifest.totals.days}`,
  `Daily documents: ${bundle.manifest.totals.dailyDocuments}`,
  `Weekday mini-projects: ${bundle.manifest.totals.weekdayMiniProjects}`,
  `Interview questions: ${bundle.manifest.totals.interviewQuestions}`,
  `Fixtures: ${bundle.manifest.totals.fixtures}`,
  `Orientation documents: ${bundle.manifest.totals.orientationDocuments}`,
  `Source digest: ${bundle.manifest.sourceDigest}`,
  `Output: ${options.dryRun ? 'not written' : options.outputRoot}`
].join('\n');

const main = (): void => {
  try {
    const options = parseCliOptions(process.argv.slice(2));
    if (options.help) {
      process.stdout.write(usage);
      return;
    }
    const weekNumbers = options.current ? weeksFromExistingManifest(options.outputRoot) : options.weekNumbers;
    const bundle = compileCurriculum({
      sourceRoot: options.sourceRoot,
      ...(weekNumbers ? { weekNumbers } : {})
    });
    const artifacts = bundleToArtifacts(bundle);

    if (options.check) {
      const issues = checkArtifacts(options.outputRoot, artifacts);
      if (issues.length) throw new ContentCompilerError(issues);
      process.stdout.write(`${summary(options, bundle, 'check')}\n`);
      return;
    }
    if (!options.dryRun) writeArtifactsAtomically(options.outputRoot, artifacts);
    process.stdout.write(`${summary(options, bundle, options.dryRun ? 'dry run' : 'build')}\n`);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    process.stderr.write(`${message}\n`);
    process.exitCode = 1;
  }
};

main();
