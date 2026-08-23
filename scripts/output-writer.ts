import fs from 'node:fs';
import path from 'node:path';

const toPosix = (value: string): string => value.split(path.sep).join('/');

const walkFiles = (directory: string): string[] => {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const absolute = path.join(directory, entry.name);
    return entry.isDirectory() ? walkFiles(absolute) : [absolute];
  });
};

const assertSafeOutputDirectory = (outputRoot: string): void => {
  const resolved = path.resolve(outputRoot);
  const parsed = path.parse(resolved);
  if (resolved === parsed.root || resolved === path.resolve(process.cwd()) || path.basename(resolved) === '') {
    throw new Error(`Refusing to use unsafe generated-data directory: ${resolved}`);
  }
};

export const checkArtifacts = (outputRoot: string, artifacts: Map<string, string>): string[] => {
  const resolvedOutput = path.resolve(outputRoot);
  const issues: string[] = [];
  const expectedPaths = [...artifacts.keys()].sort();
  const actualPaths = walkFiles(resolvedOutput)
    .map((file) => toPosix(path.relative(resolvedOutput, file)))
    .sort();

  for (const expectedPath of expectedPaths) {
    const absolutePath = path.join(resolvedOutput, expectedPath);
    if (!fs.existsSync(absolutePath)) {
      issues.push(`Missing generated file: ${expectedPath}`);
      continue;
    }
    const expected = artifacts.get(expectedPath) ?? '';
    const actual = fs.readFileSync(absolutePath, 'utf8').replace(/\r\n/g, '\n');
    if (actual !== expected) issues.push(`Generated file is stale: ${expectedPath}`);
  }

  const expectedSet = new Set(expectedPaths);
  for (const actualPath of actualPaths) if (!expectedSet.has(actualPath)) issues.push(`Unexpected generated file: ${actualPath}`);
  return issues;
};

export const writeArtifactsAtomically = (outputRoot: string, artifacts: Map<string, string>): void => {
  const resolvedOutput = path.resolve(outputRoot);
  assertSafeOutputDirectory(resolvedOutput);
  const parent = path.dirname(resolvedOutput);
  const basename = path.basename(resolvedOutput);
  const staging = path.join(parent, `.${basename}.tmp-${process.pid}`);
  const backup = path.join(parent, `.${basename}.backup-${process.pid}`);

  fs.mkdirSync(parent, { recursive: true });
  fs.rmSync(staging, { recursive: true, force: true });
  fs.rmSync(backup, { recursive: true, force: true });
  fs.mkdirSync(staging, { recursive: true });

  try {
    for (const [relativePath, content] of artifacts) {
      JSON.parse(content);
      const destination = path.join(staging, relativePath);
      fs.mkdirSync(path.dirname(destination), { recursive: true });
      fs.writeFileSync(destination, content, 'utf8');
    }

    const stagedIssues = checkArtifacts(staging, artifacts);
    if (stagedIssues.length) throw new Error(`Staged output failed verification:\n- ${stagedIssues.join('\n- ')}`);

    if (fs.existsSync(resolvedOutput)) fs.renameSync(resolvedOutput, backup);
    try {
      fs.renameSync(staging, resolvedOutput);
      fs.rmSync(backup, { recursive: true, force: true });
    } catch (error) {
      if (!fs.existsSync(resolvedOutput) && fs.existsSync(backup)) fs.renameSync(backup, resolvedOutput);
      throw error;
    }
  } finally {
    fs.rmSync(staging, { recursive: true, force: true });
  }
};
