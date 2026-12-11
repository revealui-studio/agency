import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');

interface VercelRedirect {
  source: string;
  destination: string;
  permanent?: boolean;
  statusCode?: number;
}

const vercel = JSON.parse(readFileSync(path.join(repoRoot, 'vercel.json'), 'utf8')) as {
  redirects: VercelRedirect[];
};

describe('vercel.json /book redirect', () => {
  it('sends /book to the Consultation book page with a temporary redirect', () => {
    const rules = vercel.redirects.filter((entry) => entry.source === '/book');
    expect(rules).toEqual([
      { source: '/book', destination: '/consultation/book', permanent: false },
    ]);
  });

  it('points at a route the client router serves', () => {
    const app = readFileSync(path.join(repoRoot, 'app/App.tsx'), 'utf8');
    expect(app).toContain("path: '/consultation/book'");
  });
});
