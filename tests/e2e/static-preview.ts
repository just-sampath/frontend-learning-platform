import { readFileSync, readdirSync } from 'node:fs';
import { join, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Page } from '@playwright/test';

export const appEntryUrl = process.env.STATIC_PREVIEW_URL ?? '/';

export function appUrl(hash = ''): string {
  return `${appEntryUrl}${hash}`;
}

export async function installStaticPreviewData(page: Page): Promise<void> {
  if (!appEntryUrl.startsWith('file:')) return;

  const dataRoot = join(fileURLToPath(new URL('.', appEntryUrl)), 'data');
  const responseBySuffix = Object.fromEntries(
    readdirSync(dataRoot, { recursive: true, encoding: 'utf8' })
      .filter((entry) => entry.endsWith('.json'))
      .map((entry) => [`/data/${entry.split(sep).join('/')}`, readFileSync(join(dataRoot, entry), 'utf8')])
  );

  await page.addInitScript((responses) => {
    const nativeFetch = window.fetch.bind(window);
    window.fetch = (input, init) => {
      const rawUrl = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
      const pathname = new URL(rawUrl, window.location.href).pathname;
      const match = Object.entries(responses).find(([suffix]) => pathname.endsWith(suffix));
      return match
        ? Promise.resolve(new Response(match[1], { status: 200, headers: { 'content-type': 'application/json' } }))
        : nativeFetch(input, init);
    };
  }, responseBySuffix);
}
