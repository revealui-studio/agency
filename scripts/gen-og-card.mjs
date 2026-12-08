#!/usr/bin/env node
/**
 * Rasterize public/og-card.png from the live catalog fixture (app/lib/og-card.ts)
 * plus the transparent Circuit-R master (public/favicon.svg).
 *
 * This repo never had an OG generator. Only a static PNG. Do not invent a
 * second headline here. Copy is owned by app/lib/og-card.ts. Do not lift a
 * navy plate or checker tile out of a previous card; composite the SVG so
 * the card gradient shows through the mark.
 *
 * Usage (after pnpm install, with development dependencies installed):
 *   node scripts/gen-og-card.mjs
 */
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const HEADLINE =
  'AI agents that answer, book and follow up for your business, set up on your own domain.';
const HEADLINE_ROW_1 = 'AI agents that answer, book and follow up for';
const HEADLINE_ROW_2 = 'your business, set up on your own domain.';
const SKU_LINE =
  'Consultation $300/hr, Pilot $3,997 (includes 1 Adapter), Launch $14,500 (up to 3 Adapters), Care $1,997/mo';
const SKU_ROW_1 = 'Consultation $300/hr, Pilot $3,997 (includes 1 Adapter),';
const SKU_ROW_2 = 'Launch $14,500 (up to 3 Adapters), Care $1,997/mo';
const BOOKING_LINE = 'Book a 30-minute intro.';
const URL_LINE = 'revealuistudio.com';
const PLATE = '#060d1a';
const AMBER = '#eeb300';

function exportedStringConst(source, name) {
  const match = source.match(new RegExp(`^export const ${name} = '([^']*)';$`, 'm'));
  return match?.[1] ?? null;
}

function assertLiveCopy() {
  if (`${HEADLINE_ROW_1} ${HEADLINE_ROW_2}` !== HEADLINE) {
    throw new Error('Headline rows drifted from the locked headline');
  }
  const fixture = readFileSync(path.join(ROOT, 'app/lib/og-card.ts'), 'utf8');
  const hero = readFileSync(path.join(ROOT, 'app/components/agency/Hero.tsx'), 'utf8');
  if (!fixture.includes(HEADLINE)) {
    throw new Error('og-card headline drifted from app/lib/og-card.ts');
  }
  if (!hero.includes(HEADLINE)) {
    throw new Error('OG headline must match the published hero headline');
  }
  if (`${SKU_ROW_1} ${SKU_ROW_2}` !== SKU_LINE) {
    throw new Error('SKU rows drifted from the locked SKU line');
  }
  if (SKU_LINE.includes('Proof Sprint')) {
    throw new Error('Proof Sprint is retired as a public name');
  }
  if (!fixture.includes(SKU_LINE)) {
    throw new Error('app/lib/og-card.ts is missing the locked SKU line');
  }
  if (!fixture.includes(BOOKING_LINE)) {
    throw new Error('app/lib/og-card.ts is missing the booking line');
  }
  if (exportedStringConst(fixture, 'OG_CARD_URL') !== URL_LINE) {
    throw new Error('app/lib/og-card.ts OG_CARD_URL drifted from the locked host');
  }
}

function resolveSharp() {
  const require = createRequire(import.meta.url);
  try {
    return require('sharp');
  } catch {
    throw new Error(
      'sharp is a required development dependency. Run pnpm install before generating the card.',
    );
  }
}

function crc32(buf) {
  let crc = 0xffffffff;
  for (const byte of buf) {
    crc ^= byte;
    for (let i = 0; i < 8; i++) {
      crc = crc & 1 ? (crc >>> 1) ^ 0xedb88320 : crc >>> 1;
    }
  }
  return ~crc >>> 0;
}

function pngChunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii');
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])));
  return Buffer.concat([len, typeBuf, data, crc]);
}

function injectTextChunks(png, fields) {
  const iend = png.lastIndexOf(Buffer.from('IEND'));
  if (iend < 4) throw new Error('PNG missing IEND');
  const before = png.subarray(0, iend - 4);
  const end = png.subarray(iend - 4);
  const extras = Object.entries(fields).map(([key, value]) =>
    pngChunk('tEXt', Buffer.from(`${key}\0${value}`, 'latin1')),
  );
  return Buffer.concat([before, ...extras, end]);
}

async function main() {
  assertLiveCopy();
  const sharp = resolveSharp();

  // Transparent Circuit-R master already in the repo. Same 88px slot (72,64).
  // No navy plate and no checker grid. The card fill shows through.
  const markSvg = readFileSync(path.join(ROOT, 'public/favicon.svg'));
  const markText = markSvg.toString('utf8');
  if (markText.includes('<rect') || markText.includes('#060d1a')) {
    throw new Error('Circuit-R master must be the transparent variant');
  }
  const mark = await sharp(markSvg).resize(88, 88, { fit: 'fill' }).png().toBuffer();

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0a2c5a"/>
      <stop offset="1" stop-color="${PLATE}"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect x="72" y="248" width="96" height="6" rx="3" fill="${AMBER}"/>
  <text x="72" y="318" fill="#ffffff" font-family="Inter, Liberation Sans, DejaVu Sans, sans-serif" font-size="40" font-weight="700">${HEADLINE_ROW_1}</text>
  <text x="72" y="368" fill="#ffffff" font-family="Inter, Liberation Sans, DejaVu Sans, sans-serif" font-size="40" font-weight="700">${HEADLINE_ROW_2}</text>
  <text x="72" y="462" fill="#c5d4e8" font-family="Inter, Liberation Sans, DejaVu Sans, sans-serif" font-size="20" font-weight="500">${SKU_ROW_1}</text>
  <text x="72" y="490" fill="#c5d4e8" font-family="Inter, Liberation Sans, DejaVu Sans, sans-serif" font-size="20" font-weight="500">${SKU_ROW_2}</text>
  <text x="72" y="528" fill="#c5d4e8" font-family="Inter, Liberation Sans, DejaVu Sans, sans-serif" font-size="22" font-weight="500">${BOOKING_LINE}</text>
  <text x="72" y="588" fill="#8aa0bd" font-family="Inter, Liberation Sans, DejaVu Sans, sans-serif" font-size="18" font-weight="400">${URL_LINE}</text>
</svg>`;

  const card = await sharp(Buffer.from(svg))
    .png()
    .composite([{ input: mark, left: 72, top: 64 }])
    .removeAlpha()
    .png()
    .toBuffer();

  const out = injectTextChunks(card, {
    Headline: HEADLINE,
    SkuLine: SKU_LINE,
    BookingLine: BOOKING_LINE,
    Url: URL_LINE,
    Plate: PLATE,
    Source: 'app/lib/og-card.ts + public/favicon.svg',
  });

  const dest = path.join(ROOT, 'public/og-card.png');
  writeFileSync(dest, out);
  const sha = createHash('sha256').update(out).digest('hex');
  console.log(`og-card.png ${out.length} bytes sha256=${sha}`);
  console.log(`headline: ${HEADLINE}`);
  console.log(`sku: ${SKU_LINE}`);
  console.log(`booking: ${BOOKING_LINE}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
