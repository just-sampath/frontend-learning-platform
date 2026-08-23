import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {
  generatedBundleSchema,
  type ChecklistItem,
  type ContentBlock,
  type ContentDocument,
  type ContentLink,
  type Day,
  type FixtureCollection,
  type GeneratedBundle,
  type InterviewBank,
  type InterviewQuestion,
  type Manifest,
  type Orientation,
  type ReflectionField,
  type Week
} from './content-schema.js';

const WEEK_DIRECTORY_PATTERN = /^week-(\d{2})-[a-z0-9-]+$/;
const QUESTION_ID_PATTERN = /^Q\d{3}$/;
const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const;
const DAILY_DOCUMENTS = [
  ['learn', 'learn.md'],
  ['miniProject', 'mini-project.md'],
  ['mainIntegration', 'main-integration.md'],
  ['feedback', 'feedback.md']
] as const;

type DailyDocumentKey = (typeof DAILY_DOCUMENTS)[number][0];
type DocumentKind = ContentDocument['kind'];

export interface CompileOptions {
  sourceRoot: string;
  weekNumbers?: number[];
}

interface QuestionPrompt {
  id: string;
  prompt: string;
}

interface AnswerSection extends QuestionPrompt {
  markdown: string;
}

interface DocumentQuestionOccurrence extends QuestionPrompt {
  role: 'question' | 'answer' | 'reference';
}

interface ParsedDocumentParts {
  blocks: ContentBlock[];
  checklists: ChecklistItem[];
}

export class ContentCompilerError extends Error {
  readonly issues: string[];

  constructor(issues: string[]) {
    super(`Content compilation failed with ${issues.length} issue${issues.length === 1 ? '' : 's'}:\n- ${issues.join('\n- ')}`);
    this.name = 'ContentCompilerError';
    this.issues = issues;
  }
}

const toPosix = (value: string): string => value.split(path.sep).join('/');

const normaliseMarkdown = (value: string): string => `${value.replace(/\r\n/g, '\n').trimEnd()}\n`;

const readText = (file: string): string => normaliseMarkdown(fs.readFileSync(file, 'utf8'));

const unique = <T>(values: T[]): T[] => [...new Set(values)];

const countWords = (markdown: string): number => {
  const withoutCode = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/[#>*_[\]()|]/g, ' ');
  return withoutCode.trim() ? withoutCode.trim().split(/\s+/).length : 0;
};

const slugify = (value: string): string => value
  .toLowerCase()
  .replace(/[`*_]/g, '')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '') || 'section';

const documentIdForPath = (sourcePath: string): string => `doc-${sourcePath
  .replace(/\.[^.]+$/, '')
  .replace(/[^a-zA-Z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '')
  .toLowerCase()}`;

const requireMatch = (value: string, pattern: RegExp, description: string, issues: string[]): string => {
  const match = value.match(pattern)?.[1]?.trim();
  if (!match) {
    issues.push(`Missing ${description}`);
    return '';
  }
  return match;
};

const linesOutsideFences = (markdown: string): string[] => {
  let inFence = false;
  return markdown.split('\n').map((line) => {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      return '';
    }
    return inFence ? '' : line;
  });
};

const parseDocumentParts = (markdown: string, documentId: string): ParsedDocumentParts => {
  const lines = markdown.split('\n');
  const blockStarts: Array<{ index: number; heading: string | null; level: 0 | 2; baseId: string }> = [];
  let inFence = false;
  let firstHeadingIndex = -1;

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index] ?? '';
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    if (firstHeadingIndex === -1 && /^#\s+/.test(line)) {
      firstHeadingIndex = index;
      continue;
    }
    const heading = line.match(/^##\s+(.+)$/)?.[1]?.trim();
    if (heading) blockStarts.push({ index, heading, level: 2, baseId: slugify(heading) });
  }

  const contentStart = firstHeadingIndex >= 0 ? firstHeadingIndex + 1 : 0;
  const firstSectionIndex = blockStarts[0]?.index ?? lines.length;
  const intro = lines.slice(contentStart, firstSectionIndex).join('\n').trim();
  if (intro) blockStarts.unshift({ index: contentStart, heading: null, level: 0, baseId: 'intro' });
  if (blockStarts.length === 0) blockStarts.push({ index: contentStart, heading: null, level: 0, baseId: 'content' });

  const blocks: ContentBlock[] = [];
  const checklists: ChecklistItem[] = [];
  const usedIds = new Map<string, number>();
  let checklistIndex = 0;

  for (let blockIndex = 0; blockIndex < blockStarts.length; blockIndex += 1) {
    const start = blockStarts[blockIndex];
    if (!start) continue;
    const end = blockStarts[blockIndex + 1]?.index ?? lines.length;
    const baseCount = (usedIds.get(start.baseId) ?? 0) + 1;
    usedIds.set(start.baseId, baseCount);
    const blockId = `${documentId}--${start.baseId}${baseCount > 1 ? `-${baseCount}` : ''}`;
    const blockMarkdown = lines.slice(start.index, end).join('\n').trim();
    if (!blockMarkdown) continue;

    const blockChecklistIds: string[] = [];
    let blockInFence = false;
    for (const line of blockMarkdown.split('\n')) {
      if (/^\s*```/.test(line)) {
        blockInFence = !blockInFence;
        continue;
      }
      if (blockInFence) continue;
      const checkbox = line.match(/^\s*-\s+\[([ xX])\]\s+(.+?)\s*$/);
      if (!checkbox?.[2]) continue;
      checklistIndex += 1;
      const checklistId = `${documentId}--check-${String(checklistIndex).padStart(2, '0')}`;
      blockChecklistIds.push(checklistId);
      checklists.push({
        id: checklistId,
        text: checkbox[2],
        checkedInSource: checkbox[1]?.toLowerCase() === 'x',
        blockId
      });
    }

    blocks.push({
      id: blockId,
      heading: start.heading,
      level: start.level,
      markdown: `${blockMarkdown}\n`,
      checklistIds: blockChecklistIds
    });
  }

  return { blocks, checklists };
};

const parseLinks = (markdown: string, sourcePath: string, sourceRoot: string): ContentLink[] => {
  const searchable = linesOutsideFences(markdown).join('\n');
  const links: ContentLink[] = [];
  const pattern = /(?<!!)\[([^\]]+)\]\(([^)]+)\)/g;
  for (const match of searchable.matchAll(pattern)) {
    const label = match[1]?.trim() ?? '';
    let href = match[2]?.trim() ?? '';
    const titleSuffix = href.match(/^(\S+)\s+["'][^"']+["']$/)?.[1];
    if (titleSuffix) href = titleSuffix;
    href = href.replace(/^<|>$/g, '');
    if (!href) continue;

    if (/^https?:\/\//i.test(href)) {
      links.push({ label, href, kind: 'external', resolvedSourcePath: null, targetExists: true, includedInBuild: true });
      continue;
    }
    if (/^mailto:/i.test(href)) {
      links.push({ label, href, kind: 'email', resolvedSourcePath: null, targetExists: true, includedInBuild: true });
      continue;
    }
    if (href.startsWith('#')) {
      links.push({ label, href, kind: 'anchor', resolvedSourcePath: sourcePath, targetExists: true, includedInBuild: true });
      continue;
    }

    const pathPart = href.split('#')[0]?.split('?')[0] ?? '';
    let decoded = pathPart;
    try {
      decoded = decodeURIComponent(pathPart);
    } catch {
      // Keep the literal path. The existence check below will report it if invalid.
    }
    const resolvedSourcePath = toPosix(path.normalize(path.join(path.dirname(sourcePath), decoded)));
    const absoluteTarget = path.join(sourceRoot, resolvedSourcePath);
    links.push({
      label,
      href,
      kind: 'internal',
      resolvedSourcePath,
      targetExists: fs.existsSync(absoluteTarget),
      includedInBuild: false
    });
  }
  return links;
};

const extractQuestionIds = (markdown: string): string[] => unique(
  [...linesOutsideFences(markdown).join('\n').matchAll(/\bQ\d{3}\b/g)]
    .map((match) => match[0])
    .filter((value) => QUESTION_ID_PATTERN.test(value))
).sort();

const extractPromptLines = (markdown: string): QuestionPrompt[] => {
  const searchable = linesOutsideFences(markdown).join('\n');
  const prompts: QuestionPrompt[] = [];
  const bulletPattern = /^-\s+\*\*(Q\d{3}):\*\*\s*(.+?)\s*$/gm;
  const answerPattern = /^\*\*(Q\d{3}):\s*(.+?)\*\*\s*$/gm;
  for (const match of searchable.matchAll(bulletPattern)) {
    if (match[1] && match[2]) prompts.push({ id: match[1], prompt: match[2].trim() });
  }
  for (const match of searchable.matchAll(answerPattern)) {
    if (match[1] && match[2]) prompts.push({ id: match[1], prompt: match[2].trim() });
  }
  return prompts;
};

const extractAnswerSections = (markdown: string): AnswerSection[] => {
  const pattern = /^\*\*(Q\d{3}):\s*(.+?)\*\*\s*$/gm;
  const matches = [...markdown.matchAll(pattern)];
  const answers: AnswerSection[] = [];
  for (let index = 0; index < matches.length; index += 1) {
    const match = matches[index];
    const id = match?.[1];
    const prompt = match?.[2]?.trim();
    const start = (match?.index ?? 0) + (match?.[0].length ?? 0);
    const nextQuestion = matches[index + 1]?.index ?? markdown.length;
    const nextSectionOffset = markdown.slice(start).search(/^##\s+/m);
    const nextSection = nextSectionOffset >= 0 ? start + nextSectionOffset : markdown.length;
    const end = Math.min(nextQuestion, nextSection);
    const answer = markdown.slice(start, end).trim();
    if (id && prompt && answer) answers.push({ id, prompt, markdown: `${answer}\n` });
  }
  return answers;
};

const parseDocument = (
  absolutePath: string,
  sourceRoot: string,
  kind: DocumentKind,
  issues: string[]
): ContentDocument => {
  const sourcePath = toPosix(path.relative(sourceRoot, absolutePath));
  if (!fs.existsSync(absolutePath)) {
    issues.push(`Missing required document: ${sourcePath}`);
    return {
      id: documentIdForPath(sourcePath),
      kind,
      title: 'Missing document',
      intendedWeekday: null,
      sourcePath,
      markdown: '# Missing document\n',
      wordCount: 2,
      blocks: [{ id: `${documentIdForPath(sourcePath)}--content`, heading: null, level: 0, markdown: 'Missing document\n', checklistIds: [] }],
      checklists: [],
      links: [],
      questionIds: []
    };
  }
  const markdown = readText(absolutePath);
  const title = requireMatch(markdown, /^#\s+(.+)$/m, `H1 title in ${sourcePath}`, issues);
  const intendedWeekday = markdown.match(/^intended weekday:\s*(.+)$/im)?.[1]?.trim() ?? null;
  const id = documentIdForPath(sourcePath);
  const parts = parseDocumentParts(markdown, id);
  return {
    id,
    kind,
    title,
    intendedWeekday,
    sourcePath,
    markdown,
    wordCount: countWords(markdown),
    blocks: parts.blocks,
    checklists: parts.checklists,
    links: parseLinks(markdown, sourcePath, sourceRoot),
    questionIds: extractQuestionIds(markdown)
  };
};

const extractSectionBody = (markdown: string, heading: string, issues: string[], sourcePath: string): string => {
  const escapedHeading = heading.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = markdown.match(new RegExp(`^## ${escapedHeading}\\s*\\n([\\s\\S]*?)(?=^## |\\s*$)`, 'm'))?.[1]?.trim();
  if (!match) {
    issues.push(`Missing ${heading} section body in ${sourcePath}`);
    return '';
  }
  return match;
};

const normaliseComparableTitle = (value: string): string => value
  .replace(/[`*_]/g, '')
  .replace(/[.:?]+$/g, '')
  .replace(/\s+/g, ' ')
  .trim()
  .toLowerCase();

const parseDailyMap = (markdown: string, sourcePath: string, issues: string[]): Week['dailyMap'] => {
  const rows: Week['dailyMap'] = [];
  const pattern = /^\| Day (\d),\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|$/gm;
  for (const match of markdown.matchAll(pattern)) {
    const dayNumber = Number(match[1]);
    if (!match[2] || !match[3] || !match[4] || !match[5]) continue;
    rows.push({
      dayNumber,
      weekday: match[2].trim(),
      learning: match[3].trim(),
      miniProject: match[4].trim(),
      mainProjectSlice: match[5].trim()
    });
  }
  if (rows.length !== 7) issues.push(`${sourcePath} must contain exactly seven Daily map rows; found ${rows.length}`);
  return rows;
};

const collectDocumentChecklists = (documents: ContentDocument[]): string[] => documents.flatMap((document) => document.checklists.map((item) => item.id));

const extractReflectionFields = (document: ContentDocument): ReflectionField[] => {
  const fields: ReflectionField[] = [];
  let fieldIndex = 0;
  for (const block of document.blocks) {
    if (!block.heading || !/(?:retrospective|milestone record|weekly score)/i.test(block.heading)) continue;
    const candidateLines = linesOutsideFences(block.markdown);
    for (const line of candidateLines) {
      const bullet = line.match(/^\s*-\s+(?!\[[ xX]\])(.+?)\s*$/)?.[1]?.trim();
      const topicPrompt = line.match(/^Topic-specific prompt:\s*(.+?)\s*$/i)?.[1]?.trim();
      const label = bullet ?? topicPrompt;
      if (!label) continue;
      fieldIndex += 1;
      fields.push({
        id: `${document.id}--response-${String(fieldIndex).padStart(2, '0')}`,
        label: label.replace(/:$/, ''),
        input: /(?:0 to 10|score)/i.test(label) ? 'score' : label.endsWith('?') || topicPrompt ? 'long-text' : 'text',
        blockId: block.id
      });
    }
  }
  return fields;
};

const parseWeek = (sourceRoot: string, directoryName: string, issues: string[]): Week => {
  const sourceDirectory = directoryName;
  const directory = path.join(sourceRoot, directoryName);
  const weekNumber = Number(directoryName.match(WEEK_DIRECTORY_PATTERN)?.[1]);
  const weekId = `week-${String(weekNumber).padStart(2, '0')}`;
  const overview = parseDocument(path.join(directory, 'week.md'), sourceRoot, 'week-overview', issues);
  const project = parseDocument(path.join(directory, 'project.md'), sourceRoot, 'project', issues);
  const titleMatch = overview.markdown.match(/^# Week (\d+):\s*(.+)$/m);
  const title = titleMatch?.[2]?.trim() ?? '';
  if (Number(titleMatch?.[1]) !== weekNumber) issues.push(`${overview.sourcePath} week number does not match ${directoryName}`);
  if (!title) issues.push(`Missing week title in ${overview.sourcePath}`);
  const mainProject = requireMatch(overview.markdown, /^Main project:\s*\*\*(.+?)\*\*$/m, `main project in ${overview.sourcePath}`, issues);
  const milestone = requireMatch(overview.markdown, /^Milestone:\s*\*\*(.+?)\*\*$/m, `milestone in ${overview.sourcePath}`, issues);
  const outcome = extractSectionBody(overview.markdown, 'Outcome', issues, overview.sourcePath);
  const dailyMap = parseDailyMap(overview.markdown, overview.sourcePath, issues);
  const projectScope = [...project.markdown.matchAll(/^-\s+\[[ xX]\]\s+([A-Z]{2,5}-\d+)\s+(.+?)\s*$/gm)].map((match) => ({
    id: match[1] ?? '',
    text: match[2]?.trim() ?? ''
  }));
  if (projectScope.length === 0) issues.push(`No project scope IDs found in ${project.sourcePath}`);

  const days: Day[] = [];
  for (let dayNumber = 1; dayNumber <= 7; dayNumber += 1) {
    const dayDirectoryName = `day-${String(dayNumber).padStart(2, '0')}`;
    const dayDirectory = path.join(directory, dayDirectoryName);
    const parsed = {} as Record<DailyDocumentKey, ContentDocument>;
    for (const [key, filename] of DAILY_DOCUMENTS) {
      const kind: DocumentKind = key === 'miniProject' ? 'mini-project' : key === 'mainIntegration' ? 'main-integration' : key;
      parsed[key] = parseDocument(path.join(dayDirectory, filename), sourceRoot, kind, issues);
    }
    const weekday = WEEKDAYS[dayNumber - 1] ?? '';
    for (const document of Object.values(parsed)) {
      if (document.intendedWeekday?.toLowerCase() !== weekday.toLowerCase()) {
        issues.push(`${document.sourcePath} must identify intended weekday as ${weekday}`);
      }
    }
    const dayId = `${weekId}-day-${String(dayNumber).padStart(2, '0')}`;
    const learnTitle = parsed.learn.title.replace(/^Day \d+:\s*/i, '').trim();
    const miniProjectTitle = parsed.miniProject.title.replace(/^Mini-project:\s*/i, '').trim();
    const mapRow = dailyMap.find((row) => row.dayNumber === dayNumber);
    if (dayNumber <= 5 && mapRow) {
      if (normaliseComparableTitle(mapRow.learning) !== normaliseComparableTitle(learnTitle)) {
        issues.push(`${overview.sourcePath} Day ${dayNumber} learning title does not match ${parsed.learn.sourcePath}`);
      }
      if (normaliseComparableTitle(mapRow.miniProject) !== normaliseComparableTitle(miniProjectTitle)) {
        issues.push(`${overview.sourcePath} Day ${dayNumber} mini-project title does not match ${parsed.miniProject.sourcePath}`);
      }
    }
    const documents = {
      learn: parsed.learn,
      miniProject: parsed.miniProject,
      mainIntegration: parsed.mainIntegration,
      feedback: parsed.feedback
    };
    days.push({
      id: dayId,
      weekId,
      number: dayNumber,
      weekday,
      kind: dayNumber <= 5 ? 'weekday' : dayNumber === 6 ? 'saturday' : 'sunday',
      title: learnTitle,
      miniProjectTitle,
      questionIds: unique(Object.values(documents).flatMap((document) => document.questionIds)).sort(),
      completionChecklistIds: collectDocumentChecklists([documents.miniProject, documents.mainIntegration]),
      reflectionFields: extractReflectionFields(documents.feedback),
      requiresDailyRetrospective: dayNumber <= 5,
      documents
    });
  }

  const weeklyQuestionStart = weekNumber * 20 - 4;
  const weeklyQuestionIds = Array.from({ length: 5 }, (_, index) => `Q${String(weeklyQuestionStart + index).padStart(3, '0')}`);
  return {
    schemaVersion: 1,
    id: weekId,
    slug: directoryName,
    number: weekNumber,
    title,
    mainProject,
    milestone,
    outcome,
    weeklyQuestionIds,
    sourceDirectory,
    overview,
    project,
    projectScope,
    dailyMap,
    days
  };
};

const parseOrientation = (sourceRoot: string, issues: string[]): Orientation => {
  const rootDocuments = ['README.md', 'VALIDATION_REPORT.md'];
  const orientationDirectory = path.join(sourceRoot, '00-orientation');
  const orientationFiles = fs.readdirSync(orientationDirectory)
    .filter((name) => name.endsWith('.md') && name !== 'interview-bank.md')
    .sort((left, right) => left.localeCompare(right));
  const documents = [
    ...rootDocuments.map((name) => parseDocument(path.join(sourceRoot, name), sourceRoot, 'root', issues)),
    ...orientationFiles.map((name) => parseDocument(path.join(orientationDirectory, name), sourceRoot, 'orientation', issues))
  ];
  return { schemaVersion: 1, documents };
};

const parseInterviewPrompts = (sourceRoot: string, issues: string[]): Map<string, string> => {
  const sourcePath = path.join(sourceRoot, '00-orientation', 'interview-bank.md');
  const markdown = readText(sourcePath);
  const prompts = new Map<string, string>();
  for (const prompt of extractPromptLines(markdown)) {
    if (prompts.has(prompt.id)) issues.push(`Duplicate ${prompt.id} in 00-orientation/interview-bank.md`);
    prompts.set(prompt.id, prompt.prompt);
  }
  if (prompts.size !== 280) issues.push(`Interview bank must contain 280 questions; found ${prompts.size}`);
  for (let number = 1; number <= 280; number += 1) {
    const id = `Q${String(number).padStart(3, '0')}`;
    if (!prompts.has(id)) issues.push(`Interview bank is missing ${id}`);
  }
  return prompts;
};

const normalisePrompt = (value: string): string => value
  .replace(/[`*_]/g, '')
  .replace(/\s+/g, ' ')
  .replace(/[.:?]+$/g, '')
  .trim()
  .toLowerCase();

const documentsFromWeeks = (weeks: Week[]): Array<{ document: ContentDocument; dayId: string | null }> => weeks.flatMap((week) => [
  { document: week.overview, dayId: null },
  { document: week.project, dayId: null },
  ...week.days.flatMap((day) => Object.values(day.documents).map((document) => ({ document, dayId: day.id })))
]);

const classifyQuestionOccurrences = (document: ContentDocument): DocumentQuestionOccurrence[] => {
  const promptLines = extractPromptLines(document.markdown);
  const answerIds = new Set(extractAnswerSections(document.markdown).map((answer) => answer.id));
  const byId = new Map<string, DocumentQuestionOccurrence>();
  for (const prompt of promptLines) {
    byId.set(prompt.id, { ...prompt, role: answerIds.has(prompt.id) ? 'answer' : 'question' });
  }
  for (const id of document.questionIds) {
    if (!byId.has(id)) byId.set(id, { id, prompt: '', role: 'reference' });
  }
  return [...byId.values()];
};

const buildInterviewBank = (
  sourceRoot: string,
  weeks: Week[],
  allPrompts: Map<string, string>,
  issues: string[]
): InterviewBank => {
  const selectedWeekNumbers = weeks.map((week) => week.number);
  const selectedIds = selectedWeekNumbers.flatMap((weekNumber) => Array.from(
    { length: 20 },
    (_, index) => `Q${String((weekNumber - 1) * 20 + index + 1).padStart(3, '0')}`
  ));
  const answerMap = new Map<string, { answer: AnswerSection; document: ContentDocument }>();
  const occurrenceMap = new Map<string, InterviewQuestion['occurrences']>();

  for (const { document, dayId } of documentsFromWeeks(weeks)) {
    for (const occurrence of classifyQuestionOccurrences(document)) {
      const knownPrompt = allPrompts.get(occurrence.id);
      if (!knownPrompt) {
        issues.push(`${document.sourcePath} references unknown interview question ${occurrence.id}`);
        continue;
      }
      if (occurrence.prompt && normalisePrompt(occurrence.prompt) !== normalisePrompt(knownPrompt)) {
        issues.push(`${document.sourcePath} changes the prompt for ${occurrence.id}`);
      }
      const occurrences = occurrenceMap.get(occurrence.id) ?? [];
      occurrences.push({
        documentId: document.id,
        sourcePath: document.sourcePath,
        dayId,
        role: occurrence.role
      });
      occurrenceMap.set(occurrence.id, occurrences);
    }
    for (const answer of extractAnswerSections(document.markdown)) {
      if (answerMap.has(answer.id)) issues.push(`Multiple model answers found for ${answer.id}`);
      answerMap.set(answer.id, { answer, document });
    }
  }

  const questions: InterviewQuestion[] = selectedIds.map((id) => {
    const prompt = allPrompts.get(id) ?? '';
    const answerRecord = answerMap.get(id);
    if (!prompt) issues.push(`Selected question ${id} is missing from the interview bank`);
    if (!answerRecord) issues.push(`Selected question ${id} has no model answer in its week documents`);
    const occurrences = occurrenceMap.get(id) ?? [];
    if (!occurrences.some((occurrence) => occurrence.role === 'question')) issues.push(`Selected question ${id} is never presented as a question`);
    if (!occurrences.some((occurrence) => occurrence.role === 'answer')) issues.push(`Selected question ${id} has no answer occurrence`);
    return {
      id,
      number: Number(id.slice(1)),
      weekNumber: Math.ceil(Number(id.slice(1)) / 20),
      prompt,
      modelAnswerMarkdown: answerRecord?.answer.markdown ?? 'Missing model answer\n',
      answerSourceDocumentId: answerRecord?.document.id ?? 'missing',
      occurrences
    };
  });
  return {
    schemaVersion: 1,
    sourcePath: '00-orientation/interview-bank.md',
    selectedWeekNumbers,
    questions
  };
};

const fixtureLanguage = (extension: string): string => ({
  '.md': 'markdown',
  '.html': 'html',
  '.js': 'javascript',
  '.ts': 'typescript',
  '.tsx': 'tsx',
  '.json': 'json'
})[extension] ?? 'text';

const parseFixtures = (sourceRoot: string, weekDocuments: ContentDocument[], issues: string[]): FixtureCollection => {
  const fixtureDirectory = path.join(sourceRoot, 'fixtures');
  const filenames = fs.readdirSync(fixtureDirectory)
    .filter((name) => name !== 'README.md' && fs.statSync(path.join(fixtureDirectory, name)).isFile())
    .sort((left, right) => left.localeCompare(right));
  const fixtures: FixtureCollection['fixtures'] = [];
  for (const filename of filenames) {
    const referencedByDocumentIds = weekDocuments
      .filter((document) => document.markdown.includes(filename))
      .map((document) => document.id);
    if (referencedByDocumentIds.length === 0) continue;
    const absolutePath = path.join(fixtureDirectory, filename);
    const extension = path.extname(filename).toLowerCase();
    const content = readText(absolutePath);
    if (extension === '.json') {
      try {
        JSON.parse(content);
      } catch (error) {
        issues.push(`Fixture fixtures/${filename} is invalid JSON: ${error instanceof Error ? error.message : String(error)}`);
      }
    }
    fixtures.push({
      id: `fixture-${slugify(filename.replace(/\.[^.]+$/, ''))}`,
      filename,
      sourcePath: `fixtures/${filename}`,
      extension: extension.slice(1),
      language: fixtureLanguage(extension),
      content,
      referencedByDocumentIds: unique(referencedByDocumentIds).sort()
    });
  }
  return { schemaVersion: 1, fixtures };
};

const allDocuments = (orientation: Orientation, weeks: Week[]): ContentDocument[] => [
  ...orientation.documents,
  ...documentsFromWeeks(weeks).map(({ document }) => document)
];

const validateDocumentIdentity = (documents: ContentDocument[], issues: string[]): void => {
  const documentIds = new Set<string>();
  const sourcePaths = new Set<string>();
  const checklistIds = new Set<string>();
  for (const document of documents) {
    if (documentIds.has(document.id)) issues.push(`Duplicate document ID: ${document.id}`);
    if (sourcePaths.has(document.sourcePath)) issues.push(`Duplicate source path: ${document.sourcePath}`);
    documentIds.add(document.id);
    sourcePaths.add(document.sourcePath);
    for (const checklist of document.checklists) {
      if (checklistIds.has(checklist.id)) issues.push(`Duplicate checklist ID: ${checklist.id}`);
      checklistIds.add(checklist.id);
    }
    for (const link of document.links) {
      if (link.kind === 'internal' && !link.targetExists) issues.push(`Broken internal link in ${document.sourcePath}: ${link.href}`);
    }
  }
};

const markIncludedLinks = (documents: ContentDocument[], includedSourcePaths: Set<string>): void => {
  for (const document of documents) {
    for (const link of document.links) {
      if (link.kind === 'internal' && link.resolvedSourcePath) link.includedInBuild = includedSourcePaths.has(link.resolvedSourcePath);
    }
  }
};

const computeSourceDigest = (sourceRoot: string, sourcePaths: string[]): string => {
  const hash = crypto.createHash('sha256');
  for (const sourcePath of unique(sourcePaths).sort()) {
    hash.update(sourcePath);
    hash.update('\0');
    hash.update(fs.readFileSync(path.join(sourceRoot, sourcePath)));
    hash.update('\0');
  }
  return `sha256:${hash.digest('hex')}`;
};

const discoverWeekDirectories = (sourceRoot: string): Array<{ name: string; number: number }> => fs.readdirSync(sourceRoot, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && WEEK_DIRECTORY_PATTERN.test(entry.name))
  .map((entry) => ({ name: entry.name, number: Number(entry.name.match(WEEK_DIRECTORY_PATTERN)?.[1]) }))
  .sort((left, right) => left.number - right.number);

export const parseWeekSelection = (specification: string): number[] => {
  const values = new Set<number>();
  for (const rawPart of specification.split(',')) {
    const part = rawPart.trim();
    if (!part) throw new Error('Week selection contains an empty item');
    const range = part.match(/^(\d+)-(\d+)$/);
    if (range) {
      const start = Number(range[1]);
      const end = Number(range[2]);
      if (start < 1 || end < start) throw new Error(`Invalid week range: ${part}`);
      for (let week = start; week <= end; week += 1) values.add(week);
      continue;
    }
    if (!/^\d+$/.test(part) || Number(part) < 1) throw new Error(`Invalid week number: ${part}`);
    values.add(Number(part));
  }
  return [...values].sort((left, right) => left - right);
};

export const compileCurriculum = (options: CompileOptions): GeneratedBundle => {
  const sourceRoot = path.resolve(options.sourceRoot);
  const issues: string[] = [];
  if (!fs.existsSync(sourceRoot) || !fs.statSync(sourceRoot).isDirectory()) {
    throw new ContentCompilerError([`Handbook source directory does not exist: ${sourceRoot}`]);
  }
  const discovered = discoverWeekDirectories(sourceRoot);
  if (discovered.length === 0) throw new ContentCompilerError([`No week directories found under ${sourceRoot}`]);
  const duplicateWeekNumbers = discovered.filter((week, index) => discovered.findIndex((candidate) => candidate.number === week.number) !== index);
  for (const duplicate of duplicateWeekNumbers) issues.push(`More than one directory claims Week ${duplicate.number}`);

  const selectedWeekNumbers = options.weekNumbers?.length
    ? unique(options.weekNumbers).sort((left, right) => left - right)
    : discovered.map((week) => week.number);
  const discoveredByNumber = new Map(discovered.map((week) => [week.number, week]));
  for (const selected of selectedWeekNumbers) if (!discoveredByNumber.has(selected)) issues.push(`Requested Week ${selected} does not exist`);
  if (issues.length) throw new ContentCompilerError(issues);

  const weeks = selectedWeekNumbers.map((number) => parseWeek(sourceRoot, discoveredByNumber.get(number)?.name ?? '', issues));
  const orientation = parseOrientation(sourceRoot, issues);
  const prompts = parseInterviewPrompts(sourceRoot, issues);
  const interviewBank = buildInterviewBank(sourceRoot, weeks, prompts, issues);
  const weekDocuments = documentsFromWeeks(weeks).map(({ document }) => document);
  const fixtures = parseFixtures(sourceRoot, weekDocuments, issues);
  const documents = allDocuments(orientation, weeks);
  validateDocumentIdentity(documents, issues);

  const includedSourcePaths = new Set([
    ...documents.map((document) => document.sourcePath),
    interviewBank.sourcePath,
    ...fixtures.fixtures.map((fixture) => fixture.sourcePath)
  ]);
  markIncludedLinks(documents, includedSourcePaths);

  for (const week of weeks) {
    const seenScopeIds = new Set<string>();
    for (const scopeItem of week.projectScope) {
      if (seenScopeIds.has(scopeItem.id)) issues.push(`${week.project.sourcePath} repeats scope ID ${scopeItem.id}`);
      seenScopeIds.add(scopeItem.id);
    }
    const weekQuestionIds = new Set(week.days.flatMap((day) => day.questionIds));
    const expectedIds = Array.from({ length: 20 }, (_, index) => `Q${String((week.number - 1) * 20 + index + 1).padStart(3, '0')}`);
    for (const id of expectedIds) if (!weekQuestionIds.has(id)) issues.push(`${week.slug} never assigns ${id}`);
  }

  const sourcePathToDocumentId = Object.fromEntries(
    documents
      .map((document) => [document.sourcePath, document.id] as const)
      .sort(([left], [right]) => left.localeCompare(right))
  );
  const digestPaths = [
    ...documents.map((document) => document.sourcePath),
    interviewBank.sourcePath,
    ...fixtures.fixtures.map((fixture) => fixture.sourcePath)
  ];
  const manifest: Manifest = {
    schemaVersion: 1,
    sourceDigest: computeSourceDigest(sourceRoot, digestPaths),
    selectedWeekNumbers,
    completeCurriculum: selectedWeekNumbers.length === discovered.length && selectedWeekNumbers.every((number, index) => number === discovered[index]?.number),
    files: {
      orientation: 'orientation.json',
      interviewBank: 'interview-bank.json',
      fixtures: 'fixtures.json'
    },
    totals: {
      weeks: weeks.length,
      days: weeks.reduce((total, week) => total + week.days.length, 0),
      dailyDocuments: weeks.reduce((total, week) => total + week.days.length * 4, 0),
      weekdayMiniProjects: weeks.reduce((total, week) => total + week.days.filter((day) => day.kind === 'weekday').length, 0),
      interviewQuestions: interviewBank.questions.length,
      fixtures: fixtures.fixtures.length,
      orientationDocuments: orientation.documents.length,
      contentWords: documents.reduce((total, document) => total + document.wordCount, 0)
    },
    weeks: weeks.map((week) => ({
      id: week.id,
      number: week.number,
      slug: week.slug,
      title: week.title,
      mainProject: week.mainProject,
      milestone: week.milestone,
      file: `weeks/week-${String(week.number).padStart(2, '0')}.json`,
      firstDayId: week.days[0]?.id ?? '',
      lastDayId: week.days.at(-1)?.id ?? ''
    })),
    sourcePathToDocumentId
  };

  if (issues.length) throw new ContentCompilerError(issues);
  const bundle: GeneratedBundle = { manifest, orientation, interviewBank, fixtures, weeks };
  const result = generatedBundleSchema.safeParse(bundle);
  if (!result.success) {
    throw new ContentCompilerError(result.error.issues.map((issue) => `${issue.path.join('.')}: ${issue.message}`));
  }
  return result.data;
};

export const bundleToArtifacts = (bundle: GeneratedBundle): Map<string, string> => {
  const artifacts = new Map<string, string>([
    ['manifest.json', `${JSON.stringify(bundle.manifest, null, 2)}\n`],
    ['orientation.json', `${JSON.stringify(bundle.orientation, null, 2)}\n`],
    ['interview-bank.json', `${JSON.stringify(bundle.interviewBank, null, 2)}\n`],
    ['fixtures.json', `${JSON.stringify(bundle.fixtures, null, 2)}\n`]
  ]);
  for (const week of bundle.weeks) {
    artifacts.set(`weeks/week-${String(week.number).padStart(2, '0')}.json`, `${JSON.stringify(week, null, 2)}\n`);
  }
  return artifacts;
};
