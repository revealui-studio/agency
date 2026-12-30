import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { inflateSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import {
  HERO_HEADLINE,
  HERO_SHOP_LINE,
  HOME_DOCUMENT_TITLE,
  HOME_META_DESCRIPTION,
} from '@/components/agency/Hero';
import {
  PROOF_GAP_CHECK_COUNT,
  PROOF_GAP_LADDER,
  PROOF_GAP_SCORE_PROMPT,
  PROOF_GAP_SECTIONS,
} from '@/content/proof-gap';
import { engagementLabels } from '@/data/cases';
import { findBannedToolNames } from '@/lib/buyer-facing-names';
import {
  CARE,
  CONSULTATION_DELIVERABLE,
  LAUNCH,
  PILOT,
  PILOT_CREDIT_LINE,
  PUBLIC_OFFERS,
  STAGE_B_PRICE,
} from '@/lib/engagements';
import { HOME_H1_VARIANT, HOME_OG_DESCRIPTION, HOME_OG_TITLE } from '@/lib/home-document';
import {
  OG_CARD_BOOKING_LINE,
  OG_CARD_HEADLINE,
  OG_CARD_SKU_FROM_OFFERS,
  OG_CARD_SKU_LINE,
  OG_CARD_URL,
} from '@/lib/og-card';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const bannedBookingHost = new RegExp(`${'cal'}\\.com`, 'i');

function ascii85Decode(buf: Buffer): Buffer {
  let s = buf.toString('latin1').replace(/\s/g, '');
  if (s.endsWith('~>')) s = s.slice(0, -2);
  const out: number[] = [];
  let i = 0;
  while (i < s.length) {
    if (s[i] === 'z') {
      out.push(0, 0, 0, 0);
      i += 1;
      continue;
    }
    const chunk = s.slice(i, Math.min(i + 5, s.length));
    i += chunk.length;
    const pad = 5 - chunk.length;
    const padded = chunk + 'u'.repeat(pad);
    let n = 0;
    for (const ch of padded) n = n * 85 + (ch.charCodeAt(0) - 33);
    out.push((n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255);
    if (pad) out.splice(out.length - pad, pad);
  }
  return Buffer.from(out);
}

/** ReportLab print PDFs store copy in an ASCII85+Flate content stream. */
function pdfPageText(pdf: Buffer): string {
  const start = pdf.indexOf(Buffer.from('stream\n'));
  const end = pdf.indexOf(Buffer.from('endstream'), start);
  if (start === -1 || end === -1) return pdf.toString('latin1');
  const raw = pdf.subarray(start + 'stream\n'.length, end);
  try {
    return inflateSync(ascii85Decode(raw)).toString('latin1');
  } catch {
    return pdf.toString('latin1');
  }
}

function paethPredictor(left: number, up: number, upLeft: number): number {
  const estimate = left + up - upLeft;
  const leftDist = Math.abs(estimate - left);
  const upDist = Math.abs(estimate - up);
  const upLeftDist = Math.abs(estimate - upLeft);
  if (leftDist <= upDist && leftDist <= upLeftDist) return left;
  if (upDist <= upLeftDist) return up;
  return upLeft;
}

/** 8-bit non-interlaced PNG. Enough to lock favicon alpha and the OG plate. */
function decodePng(png: Buffer): {
  width: number;
  height: number;
  colorType: number;
  rgba: Buffer;
} {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  if (!png.subarray(0, 8).equals(signature)) throw new Error('not a png');
  let offset = 8;
  let width = 0;
  let height = 0;
  let bitDepth = 0;
  let colorType = 0;
  let interlace = 0;
  const idat: Buffer[] = [];
  while (offset + 8 <= png.length) {
    const length = png.readUInt32BE(offset);
    const type = png.subarray(offset + 4, offset + 8).toString('ascii');
    const data = png.subarray(offset + 8, offset + 8 + length);
    if (type === 'IHDR') {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      bitDepth = data[8] ?? 0;
      colorType = data[9] ?? 0;
      interlace = data[12] ?? 0;
    } else if (type === 'IDAT') {
      idat.push(data);
    } else if (type === 'IEND') {
      break;
    }
    offset += 12 + length;
  }
  if (bitDepth !== 8 || interlace !== 0) {
    throw new Error(`unsupported png bitDepth=${bitDepth} interlace=${interlace}`);
  }
  const channels = colorType === 6 ? 4 : colorType === 2 ? 3 : 0;
  if (channels === 0) throw new Error(`unsupported png colorType=${colorType}`);
  const raw = inflateSync(Buffer.concat(idat));
  const stride = width * channels;
  const rgba = Buffer.alloc(width * height * 4);
  let src = 0;
  let prev = Buffer.alloc(stride);
  for (let y = 0; y < height; y++) {
    const filter = raw[src] ?? 0;
    src += 1;
    const line = Buffer.alloc(stride);
    for (let i = 0; i < stride; i++) {
      const left = i >= channels ? (line[i - channels] ?? 0) : 0;
      const up = prev[i] ?? 0;
      const upLeft = i >= channels ? (prev[i - channels] ?? 0) : 0;
      const value = raw[src + i] ?? 0;
      if (filter === 0) line[i] = value;
      else if (filter === 1) line[i] = (value + left) & 255;
      else if (filter === 2) line[i] = (value + up) & 255;
      else if (filter === 3) line[i] = (value + Math.floor((left + up) / 2)) & 255;
      else if (filter === 4) line[i] = (value + paethPredictor(left, up, upLeft)) & 255;
      else throw new Error(`unsupported png filter ${filter}`);
    }
    src += stride;
    for (let x = 0; x < width; x++) {
      const sample = x * channels;
      const dest = (y * width + x) * 4;
      rgba[dest] = line[sample] ?? 0;
      rgba[dest + 1] = line[sample + 1] ?? 0;
      rgba[dest + 2] = line[sample + 2] ?? 0;
      rgba[dest + 3] = channels === 4 ? (line[sample + 3] ?? 0) : 255;
    }
    prev = line;
  }
  return { width, height, colorType, rgba };
}

function pngPixel(decoded: { width: number; rgba: Buffer }, x: number, y: number): number[] {
  const index = (y * decoded.width + x) * 4;
  return [
    decoded.rgba[index] ?? 0,
    decoded.rgba[index + 1] ?? 0,
    decoded.rgba[index + 2] ?? 0,
    decoded.rgba[index + 3] ?? 0,
  ];
}

function icoPngFrames(ico: Buffer): Buffer[] {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const frames: Buffer[] = [];
  let start = 0;
  while (start < ico.length) {
    const at = ico.indexOf(signature, start);
    if (at < 0) break;
    const iend = ico.indexOf(Buffer.from('IEND'), at);
    if (iend < 0) break;
    frames.push(ico.subarray(at, iend + 8));
    start = iend + 8;
  }
  return frames;
}

function walk(dir: string, acc: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules' || name === 'dist' || name === '.git' || name === '__tests__') {
      continue;
    }
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) {
      walk(full, acc);
      continue;
    }
    if (/\.(tsx?|html|xml|txt|json|md)$/.test(name)) acc.push(full);
  }
  return acc;
}

describe('public copy gates', () => {
  it('declares the social-image dependency and has no machine-specific fallback', () => {
    const manifest = JSON.parse(readFileSync(path.join(repoRoot, 'package.json'), 'utf8'));
    expect(manifest.devDependencies.sharp).toBeDefined();
    const generator = readFileSync(path.join(repoRoot, 'scripts/gen-og-card.mjs'), 'utf8');
    expect(generator).not.toContain('/tmp/raster');
    expect(generator).not.toContain('process.env.SHARP_PATH');
  });

  it('keeps the web checklist and PDF synchronized with section data', () => {
    const count = PROOF_GAP_SECTIONS.reduce((total, section) => total + section.checks.length, 0);
    expect(PROOF_GAP_CHECK_COUNT).toBe(count);
    expect(PROOF_GAP_SCORE_PROMPT).toContain(`/ ${count} checks`);
    const pdf = pdfPageText(readFileSync(path.join(repoRoot, 'public/proof-gap-checklist.pdf')));
    // The longer locked deliverable wraps onto a second PDF text line.
    const pdfLinesJoined = pdf.replace(/\) Tj ET\nBT[^\n]*?\(/g, ' ');
    // PDF literal strings escape parentheses.
    const pdfText = pdfLinesJoined.replace(/\\([()])/g, '$1');
    expect(pdfText).toContain(CONSULTATION_DELIVERABLE);
    expect(pdfText).toContain('Each extra root domain is $297 (Owner Edition, Pilot, and Launch).');
    expect(pdf).not.toMatch(/living pack|session share URL|one business day/i);
    expect(pdf).toContain(`/ ${count} checks`);
    for (const section of PROOF_GAP_SECTIONS) {
      for (const check of section.checks) expect(pdf).toContain(`${check.id} `);
    }
  });

  it('never exposes the retired offer name on public surfaces', () => {
    expect(PUBLIC_OFFERS.map((offer) => offer.name)).toEqual(['Consultation', 'Pilot', 'Launch']);
  });
  it('keeps the 30-minute intro calendar URL out of the public app tree', () => {
    const files = [...walk(path.join(repoRoot, 'app')), path.join(repoRoot, 'index.html')];
    const hits = files
      .filter((file) => /calendar\.google\.com|INTRO_CALL_URL/.test(readFileSync(file, 'utf8')))
      .map((file) => path.relative(repoRoot, file));
    expect(hits).toEqual([]);
  });

  it('has no third-party booking-host strings in the public tree', () => {
    const files = [
      ...walk(path.join(repoRoot, 'app')),
      ...walk(path.join(repoRoot, 'public')),
      path.join(repoRoot, 'index.html'),
      path.join(repoRoot, 'vercel.json'),
      path.join(repoRoot, 'scripts/gen-og-card.mjs'),
    ];
    const hits: string[] = [];
    for (const file of files) {
      const text = readFileSync(file, 'utf8');
      if (bannedBookingHost.test(text)) {
        hits.push(path.relative(repoRoot, file));
      }
    }
    expect(hits).toEqual([]);
  });

  it('does not print product-tier prices in the studio calculator', () => {
    const files = [
      path.join(repoRoot, 'app/lib/quote.ts'),
      path.join(repoRoot, 'app/components/agency/QuoteCalculator.tsx'),
    ];
    for (const file of files) {
      const text = readFileSync(file, 'utf8');
      expect(text).not.toMatch(/\$49/);
      expect(text).not.toMatch(/\$99/);
      expect(text).not.toMatch(/\$299/);
    }
  });

  it('keeps the About founder bio honest', () => {
    const about = readFileSync(path.join(repoRoot, 'app/routes/AboutPage.tsx'), 'utf8');
    // 2027 rewrite replaced the founder bio paragraph with the founder-direct lead.
    expect(about).toContain('Work directly with the builder who wrote the runtime.');
    expect(about).toContain('the founder and builder of RevealUI');
    expect(about).not.toMatch(/ten years/i);
    expect(about).not.toMatch(/AT&T|T-Mobile/i);
    expect(about).not.toMatch(/computer science|CS degree/i);
  });

  it('does not paint retired SKU titles on public routes', () => {
    const files = [
      ...walk(path.join(repoRoot, 'app/routes')),
      path.join(repoRoot, 'app/content/receipt.ts'),
    ];
    const banned = /Fleet Stamp|Custom Build|AI Integration/;
    const hits: string[] = [];
    for (const file of files) {
      if (banned.test(readFileSync(file, 'utf8'))) {
        hits.push(path.relative(repoRoot, file));
      }
    }
    expect(hits).toEqual([]);
    const labels = Object.values(engagementLabels);
    expect(labels).not.toContain('Fleet Stamp');
    expect(labels).not.toContain('Custom Build');
    expect(labels).not.toContain('AI Integration');
    expect(labels).not.toContain('Architecture Review');
  });

  it('does not sell the retired local-shop identity', () => {
    const files = [
      path.join(repoRoot, 'index.html'),
      path.join(repoRoot, 'app/App.tsx'),
      path.join(repoRoot, 'app/components/agency/Hero.tsx'),
      path.join(repoRoot, 'app/components/agency/ContactForm.tsx'),
      path.join(repoRoot, 'app/components/agency/QuoteCalculator.tsx'),
      path.join(repoRoot, 'app/components/agency/ServiceTeasers.tsx'),
      path.join(repoRoot, 'app/content/receipt.ts'),
      path.join(repoRoot, 'app/lib/engagements.ts'),
      path.join(repoRoot, 'app/lib/og-card.ts'),
      path.join(repoRoot, 'app/lib/quote.ts'),
      path.join(repoRoot, 'app/lib/site.ts'),
      path.join(repoRoot, 'app/routes/AboutPage.tsx'),
      path.join(repoRoot, 'app/routes/ContactPage.tsx'),
      path.join(repoRoot, 'app/routes/HomePage.tsx'),
      path.join(repoRoot, 'app/routes/ProcessPage.tsx'),
      path.join(repoRoot, 'app/routes/ProofGapPage.tsx'),
      path.join(repoRoot, 'app/content/guardrail.ts'),
      path.join(repoRoot, 'app/content/proof-gap.ts'),
      path.join(repoRoot, 'app/components/agency/ProofGapForm.tsx'),
      path.join(repoRoot, 'app/routes/ServicesPage.tsx'),
      path.join(repoRoot, 'app/components/agency/RevealFleet.tsx'),
      path.join(repoRoot, 'app/components/agency/WhoStudioIsFor.tsx'),
      path.join(repoRoot, 'app/components/agency/TrustRoadmap.tsx'),
      path.join(repoRoot, 'app/content/trust.ts'),
      path.join(repoRoot, 'app/lib/fleet.ts'),
    ];
    const banned =
      /written plan|local studio|one-person software studio|call us|Alcoa|Architecture review artifact bundle|plus a demo|and a demo/i;
    const hits: string[] = [];
    for (const file of files) {
      if (banned.test(readFileSync(file, 'utf8'))) {
        hits.push(path.relative(repoRoot, file));
      }
    }
    expect(hits).toEqual([]);
    const offers = readFileSync(path.join(repoRoot, 'app/lib/engagements.ts'), 'utf8');
    expect(offers).toContain("name: 'Consultation'");
    expect(offers).toContain("name: 'Pilot'");
    expect(offers).not.toContain("name: 'Proof Sprint'");
    expect(offers).toContain("name: 'Launch'");
    expect(offers).toContain("'$3,997'");
    expect(offers).not.toMatch(/\$3,500/);
    expect(offers).not.toMatch(/\bdemo\b/i);
    expect(readFileSync(path.join(repoRoot, 'app/lib/quote.ts'), 'utf8')).not.toMatch(/\bSpec\b/);
  });

  it('does not sell live-or-holdback, four acceptance tests, or a first-half refund', () => {
    const files = [
      ...walk(path.join(repoRoot, 'app')),
      path.join(repoRoot, 'index.html'),
      path.join(repoRoot, 'README.md'),
    ];
    const banned =
      /live-or-holdback|four tests|signup-to-paid|first half back|make-good|receipted agent action/i;
    const hits: string[] = [];
    for (const file of files) {
      if (banned.test(readFileSync(file, 'utf8'))) {
        hits.push(path.relative(repoRoot, file));
      }
    }
    expect(hits).toEqual([]);
  });

  it('serves the Circuit-R masters, not the faceted navy trace or old geometric R', () => {
    const favicon = readFileSync(path.join(repoRoot, 'public/favicon.svg'), 'utf8');
    const mark = readFileSync(path.join(repoRoot, 'public/revealui-mark.svg'), 'utf8');
    const nav = readFileSync(path.join(repoRoot, 'app/components/NavBar.tsx'), 'utf8');
    const pathCount = (mark.match(/<path/g) ?? []).length;
    const viaCount = (mark.match(/<circle/g) ?? []).length;
    expect(mark).toContain('viewBox="0 0 512 512"');
    expect(pathCount).toBeGreaterThanOrEqual(70);
    expect(viaCount).toBeGreaterThanOrEqual(50);
    expect(mark).toContain('Q207,159');
    // Locked kit master: true alpha, translate(-310,-320). sha256 a9403150…
    expect(mark).toContain('translate(256,256) scale(1.06) translate(-310,-320)');
    expect(mark).not.toContain('translate(-300');
    expect(mark).not.toContain('translate(-330');
    expect(mark).not.toContain('<rect');
    expect(mark).not.toContain('#060d1a');
    expect(mark).toContain('mask="url(#cm)"');
    expect(mark).toContain('maskUnits="userSpaceOnUse"');
    expect(mark).toContain('#0a2c5a');
    expect(mark).toContain('#002247');
    expect(mark).toContain('#0e3468');
    expect(mark).toContain('#9fc9ff');
    expect(mark).toContain('#f0b519');
    expect(mark).not.toContain('#164687');
    expect(mark).not.toContain('#1e57a8');
    expect(mark).not.toContain('#e8f1ff');
    expect(mark).not.toContain('#f8fafd');
    expect(mark).not.toContain('M26 50');
    expect(mark).not.toContain('M34 11');
    expect(mark).not.toContain('viewBox="0 0 82 100"');
    expect(mark).not.toContain('fill="#003d94"');
    expect(mark).not.toContain('rx="22"');
    expect(mark).toBe(favicon);
    expect(createHash('sha256').update(mark).digest('hex')).toBe(
      'a94031503236900c7711cc3c9b766e584fc1079ff820a05a969e8cc1d7acfa33',
    );
    expect(nav).toContain('RevealUIWordmark');
    expect(nav).toContain('aria-label="RevealUI Studio home"');
    expect(nav).not.toContain('/revealui-mark.svg');
    expect(nav).not.toContain('CIRCUIT_R_NAV_PX');
    expect(nav).not.toContain('data-circuit-r-chrome');
    expect(nav).not.toContain('h-9 w-auto');
    expect(nav).not.toContain('w-9');
    expect(nav).not.toContain('width={36}');
    expect(nav).not.toContain('/favicon.svg');
    expect(nav).not.toContain('/icon-mark.svg');
    expect(nav).not.toContain('wordmark-light');
    expect(nav).not.toContain('wordmark-dark');
    expect(readFileSync(path.join(repoRoot, 'index.html'), 'utf8')).toContain(
      '"logo": "https://revealuistudio.com/favicon.svg"',
    );

    // Leftover alternate marks from the faceted / tiled / mono / wordmark
    // families. #153 already dropped icon-mark.svg; keep the inventory shut.
    const leftoverMarks = [
      'public/icon-mark.svg',
      'public/icon-maskable.svg',
      'public/revealui-mark-mono.svg',
      'public/revealui-logo.svg',
      'public/revealui-logo-dark.svg',
      'public/wordmark-light.svg',
      'public/wordmark-dark.svg',
      'public/icon-192.png',
      'public/icon-512.png',
      'public/icon-maskable-512.png',
    ];
    expect(leftoverMarks.filter((rel) => existsSync(path.join(repoRoot, rel)))).toEqual([]);

    const publicNames = readdirSync(path.join(repoRoot, 'public'));
    expect(
      publicNames.filter((name) => /mark|logo|wordmark|favicon|icon/i.test(name)).sort(),
    ).toEqual(
      [
        'apple-touch-icon.png',
        'favicon.ico',
        'favicon.png',
        'favicon.svg',
        'revealui-mark.svg',
      ].sort(),
    );
  });

  it('keeps default Circuit-R rasters transparent and the navy plate on the iOS adapter only', () => {
    const plate = [6, 13, 26];
    const faviconPng = decodePng(readFileSync(path.join(repoRoot, 'public/favicon.png')));
    expect(faviconPng).toMatchObject({ width: 64, height: 64, colorType: 6 });
    expect(pngPixel(faviconPng, 0, 0)).toEqual([0, 0, 0, 0]);
    expect(pngPixel(faviconPng, 63, 63)[3]).toBe(0);
    let opaque = 0;
    for (let i = 3; i < faviconPng.rgba.length; i += 4) {
      if (faviconPng.rgba[i] === 255) opaque += 1;
    }
    expect(opaque).toBeGreaterThan(100);

    const frames = icoPngFrames(readFileSync(path.join(repoRoot, 'public/favicon.ico'))).map(
      decodePng,
    );
    expect(frames.map((frame) => frame.width).sort((a, b) => a - b)).toEqual([16, 32, 48]);
    for (const frame of frames) {
      expect(frame.colorType).toBe(6);
      expect(pngPixel(frame, 0, 0)).toEqual([0, 0, 0, 0]);
      expect(pngPixel(frame, frame.width - 1, frame.height - 1)[3]).toBe(0);
    }

    const apple = decodePng(readFileSync(path.join(repoRoot, 'public/apple-touch-icon.png')));
    expect(apple).toMatchObject({ width: 180, height: 180, colorType: 2 });
    expect(pngPixel(apple, 0, 0).slice(0, 3)).toEqual(plate);
    expect(pngPixel(apple, 90, 90).slice(0, 3)).not.toEqual(plate);

    const card = decodePng(readFileSync(path.join(repoRoot, 'public/og-card.png')));
    const slotMargin = pngPixel(card, 80, 72);
    const nearby = pngPixel(card, 48, 48);
    const gap = Math.max(
      Math.abs((slotMargin[0] ?? 0) - (nearby[0] ?? 0)),
      Math.abs((slotMargin[1] ?? 0) - (nearby[1] ?? 0)),
      Math.abs((slotMargin[2] ?? 0) - (nearby[2] ?? 0)),
    );
    expect(slotMargin.slice(0, 3)).not.toEqual(plate);
    expect(gap).toBeLessThan(24);

    const index = readFileSync(path.join(repoRoot, 'index.html'), 'utf8');
    const rasters = readFileSync(path.join(repoRoot, 'scripts/gen-circuit-r-rasters.mjs'), 'utf8');
    expect(index).toContain('iOS home-screen adapter only');
    expect(rasters).toContain('only opaque navy-plate adapter');
    expect(index).toContain('"logo": "https://revealuistudio.com/favicon.svg"');
  });

  it('keeps og-card.png on the live catalog, not the retired local-shop identity', () => {
    const fixture = readFileSync(path.join(repoRoot, 'app/lib/og-card.ts'), 'utf8');
    const generator = readFileSync(path.join(repoRoot, 'scripts/gen-og-card.mjs'), 'utf8');
    const hero = readFileSync(path.join(repoRoot, 'app/components/agency/Hero.tsx'), 'utf8');
    const png = readFileSync(path.join(repoRoot, 'public/og-card.png'));
    const pngLatin1 = png.toString('latin1');
    const bannedRaster =
      /written plan|local studio|one-person software studio|\bSpec\b|cal\.com|RevDev|RevForge|RevKit|Fleet Stamp/i;

    expect(OG_CARD_HEADLINE).toBe('We build where your AI agents run, and hand you the keys.');
    expect(OG_CARD_HEADLINE).toBe(HERO_HEADLINE);
    expect(OG_CARD_HEADLINE).not.toBe(HERO_SHOP_LINE);
    expect(OG_CARD_SKU_LINE).toBe(
      'Consultation $300/hr, Pilot $3,997 (includes 1 Adapter), Launch $14,500 (up to 4 Adapters), Care $1,997/mo',
    );
    expect(OG_CARD_SKU_LINE).toBe(OG_CARD_SKU_FROM_OFFERS);
    expect(OG_CARD_SKU_LINE).not.toContain('Proof Sprint');
    expect(OG_CARD_BOOKING_LINE).toBe('Book a Consultation.');
    expect(OG_CARD_URL).toBe('revealuistudio.com');
    expect(hero).toContain(HERO_HEADLINE);
    expect(fixture).toContain(OG_CARD_HEADLINE);
    expect(fixture).toContain(OG_CARD_SKU_LINE);
    expect(fixture).toContain(OG_CARD_BOOKING_LINE);
    expect(generator).toContain(OG_CARD_HEADLINE);
    expect(generator).toContain(OG_CARD_SKU_LINE);
    expect(generator).toContain(OG_CARD_BOOKING_LINE);
    expect(generator).toContain('#060d1a');
    expect(generator).toContain('public/favicon.svg');
    expect(generator).not.toContain('.extract(');
    expect(fixture).not.toMatch(bannedRaster);
    expect(fixture).not.toMatch(/\bHour\b/);
    expect(fixture).not.toMatch(/Architecture artifact/);
    expect(fixture).not.toMatch(/\$3,500/);

    // Raster walk: utf-8 readFile of public/ misses PNG. tEXt chunks are
    // written by scripts/gen-og-card.mjs so the committed bytes stay honest.
    expect(png.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))).toBe(true);
    // Derived from Brand's approved Studio 2027 card (sha256 a1a700b3), changing
    // only the Adapter count from 3 to 4. It carries no tEXt chunks,
    // so pin the exact bytes instead of the generator's text chunks.
    expect(createHash('sha256').update(png).digest('hex')).toBe(
      '681cde411ff4f547c7f4c9cc2e4c4b38f758cf951e096b81540038f594452d84',
    );
    expect(pngLatin1).not.toMatch(bannedRaster);
    expect(pngLatin1).not.toContain('A local studio for a site or booking flow.');
    expect(pngLatin1).not.toContain('Written plan $3,500');
    expect(pngLatin1).not.toContain('Hour $300');
    expect(pngLatin1).not.toContain('Architecture artifact bundle and review');
  });

  it('keeps chrome on the presentation wordmark, without a repeated email or a raw docs host', () => {
    const nav = readFileSync(path.join(repoRoot, 'app/components/NavBar.tsx'), 'utf8');
    const footer = readFileSync(path.join(repoRoot, 'app/components/Footer.tsx'), 'utf8');
    expect(nav).toContain('RevealUIWordmark');
    expect(nav).toContain('RevealUI Studio home');
    expect(nav).not.toContain('CONTACT_EMAIL');
    const blogCopy = readFileSync(path.join(repoRoot, 'app/lib/blog-copy.ts'), 'utf8');
    expect(blogCopy).toContain("export const DOCS_NAV_LABEL = 'Docs'");
    expect(blogCopy).toContain("export const BLOG_NAV_LABEL = 'Blog'");
    expect(blogCopy).toContain('Need setup steps? Read the RevealUI docs.');
    expect(blogCopy).not.toContain('Blog is on Studio. Docs are product reference.');
    expect(footer).toContain('DOCS_NAV_LABEL');
    expect(footer).not.toContain('Documentation');
    expect(footer).not.toMatch(/docs\.revealui\.com/);
    expect(footer.match(/mailto:\$\{CONTACT_EMAIL\}/g)?.length).toBe(1);
    expect(footer).toContain('STUDIO_LEGAL_NAME');
    expect(footer).not.toMatch(/\bLLC\b/);
    // 2027 rewrite: the footer brand summary names RevealUI Studio once.
    expect(footer.match(/RevealUI Studio/g) ?? []).toHaveLength(1);
    expect(footer).not.toMatch(
      /Working session|Written plan|Architecture artifact|Launch package|Fleet Stamp/,
    );
  });

  it('names the product family RevealFleet and does not sell parked fleet members', () => {
    const files = [
      path.join(repoRoot, 'app/routes/HomePage.tsx'),
      path.join(repoRoot, 'app/routes/AboutPage.tsx'),
      path.join(repoRoot, 'app/components/agency/RevealFleet.tsx'),
      path.join(repoRoot, 'app/components/agency/Hero.tsx'),
      path.join(repoRoot, 'app/lib/fleet.ts'),
    ];
    const banned = /RevForge|RevKit|RevDev|Agency Perpetual|\$25,?000|8,?499|0\.2\.12/;
    const hits: string[] = [];
    for (const file of files) {
      if (banned.test(readFileSync(file, 'utf8'))) {
        hits.push(path.relative(repoRoot, file));
      }
    }
    expect(hits).toEqual([]);
    const fleet = readFileSync(
      path.join(repoRoot, 'app/components/agency/RevealFleet.tsx'),
      'utf8',
    ).replace(/\s+/g, ' ');
    const facts = readFileSync(path.join(repoRoot, 'app/lib/fleet.ts'), 'utf8');
    expect(fleet).toContain('Built on RevealUI, open to inspect before you buy.');
    expect(fleet).toContain('self-hosted AI agent runtime');
    expect(fleet).toContain('people, content, offers, payments, and agents');
    expect(fleet).toContain('inspect the public source code');
    expect(fleet).toContain('Software licenses, including RevealUI Owner Edition');
    expect(fleet).not.toMatch(/Architecture Review/);
    expect(fleet).not.toMatch(/Knowledge Graph \$/);
    expect(fleet).toContain('Explore {LEAD_PRODUCT} on revealui.com');
    expect(fleet).toContain('PRODUCT_SITE_URL');
    expect(fleet).not.toContain('REVVAULT_ROLE');
    expect(fleet).not.toContain('Pro Perpetual');
    expect(fleet).not.toMatch(/\$49|\$99/);
    expect(facts).toContain('RevVault');
    expect(facts).toMatch(/inside Pro/);
    expect(facts).not.toContain('PRODUCT_CATALOG');
    expect(fleet).not.toMatch(/written plan/i);
    expect(fleet).not.toMatch(/\bSpec\b/);
    expect(fleet).not.toContain('\u2014');
  });

  it('does not list Enterprise as paid studio work', () => {
    const studioSurfaces = [
      path.join(repoRoot, 'app/components/agency/Hero.tsx'),
      path.join(repoRoot, 'app/routes/AboutPage.tsx'),
      path.join(repoRoot, 'app/routes/ProcessPage.tsx'),
      path.join(repoRoot, 'app/routes/ProofGapPage.tsx'),
      path.join(repoRoot, 'app/content/proof-gap.ts'),
      path.join(repoRoot, 'app/lib/engagements.ts'),
      path.join(repoRoot, 'app/lib/quote.ts'),
      path.join(repoRoot, 'app/components/agency/ServiceTeasers.tsx'),
      path.join(repoRoot, 'app/components/agency/ContactForm.tsx'),
      path.join(repoRoot, 'app/components/agency/QuoteCalculator.tsx'),
      path.join(repoRoot, 'index.html'),
    ];
    const hits: string[] = [];
    for (const file of studioSurfaces) {
      if (/Enterprise/.test(readFileSync(file, 'utf8'))) {
        hits.push(path.relative(repoRoot, file));
      }
    }
    expect(hits).toEqual([]);
    const hero = readFileSync(path.join(repoRoot, 'app/components/agency/Hero.tsx'), 'utf8');
    const about = readFileSync(path.join(repoRoot, 'app/routes/AboutPage.tsx'), 'utf8');
    const offers = readFileSync(path.join(repoRoot, 'app/lib/engagements.ts'), 'utf8');
    const jsonLd = readFileSync(path.join(repoRoot, 'index.html'), 'utf8');
    const quote = readFileSync(path.join(repoRoot, 'app/lib/quote.ts'), 'utf8');
    expect(jsonLd).toContain(HOME_DOCUMENT_TITLE);
    expect(jsonLd).toContain(HOME_META_DESCRIPTION);
    expect(jsonLd).toContain(HOME_META_DESCRIPTION);
    expect(jsonLd).toContain(
      'RevealUI Studio, AI agents for startups, AI agent infrastructure, open source AI agents, AI agent consulting, Consultation, Pilot, Launch',
    );
    expect(jsonLd).not.toContain('agentic business runtime');
    expect(jsonLd).toContain(
      'AI agents for startups, running on your own domain. For technical founders and small agencies who already run agents. We set up AI agent infrastructure on a domain you own and operate. The 1.x line converts to the MIT license on April 8, 2028. Pro under FSL. Consultation, Pilot, or Launch. Remote first.',
    );
    expect(jsonLd).not.toContain('I help technical founders');
    expect(jsonLd).not.toContain('The intro is free');
    expect(jsonLd).not.toContain('The agentic runtime startups operate on their own domain');
    expect(jsonLd).not.toContain('"name": "Knowledge Graph"');
    expect(jsonLd).not.toContain('"name": "Architecture Review"');
    expect(HERO_HEADLINE).toBe('We build where your AI agents run, and hand you the keys.');
    expect(hero).toContain('We build where your AI agents run, and hand you the keys.');
    expect(hero).not.toMatch(/HERO_HEADLINE = 'The agentic runtime startups/);
    expect(hero).toContain('RevealUI Studio scopes one job with you');
    expect(hero).toContain("HERO_PRIMARY_CTA = 'Book a Consultation'");
    expect(hero).toContain("HERO_SECONDARY_CTA = 'See how a Pilot works'");
    expect(hero).not.toMatch(/Book a free/i);
    expect(hero).toContain('RECEIPT_HERO_CAPTION');
    expect(hero).not.toContain('Powerful + safe');
    expect(hero).toContain(
      'Set up for you. You own and run it, with Care available if you want ongoing maintenance.',
    );
    expect(hero).toContain(
      'RevealUI Studio scopes one job with you, builds the agent inside the tools you already use, and hands it over on your own domain with a runbook and a local action log.',
    );
    expect(hero).toContain(
      'Work directly with Joshua Vaughn, the founder and builder of RevealUI.',
    );
    expect(hero).toContain('HERO_MENU');
    expect(hero).toContain('CONSULTATION.name');
    expect(hero).toContain('PILOT.name');
    expect(hero).toContain('LAUNCH.name');
    expect(hero).not.toMatch(/Fortune 500|SOC ?2 certified|SOC2 ready|Maryville/i);
    expect(findBannedToolNames(hero)).toEqual([]);
    expect(hero).not.toMatch(/Meet the Fleet/i);
    expect(about).toContain('self-hosted AI agent runtime');
    expect(about).not.toContain('agentic business runtime');
    expect(about).toContain('Scoped, fixed-price implementation');
    expect(about).toContain('Consultation');
    expect(about).toContain('Pilot');
    expect(about).toContain('Launch');
    expect(offers).toContain("name: 'Consultation'");
    expect(offers).toContain("name: 'Pilot'");
    expect(offers).not.toContain("name: 'Proof Sprint'");
    expect(offers).toContain("name: 'Launch'");
    expect(jsonLd).toContain('"name": "Consultation"');
    expect(jsonLd).toContain('"name": "Pilot"');
    expect(jsonLd).toContain('"name": "Adapter"');
    expect(jsonLd).toContain('"price": "2997"');
    expect(jsonLd).not.toContain('"name": "Proof Sprint"');
    expect(jsonLd).toContain('"name": "Launch"');
    expect(jsonLd).toContain('"price": "300"');
    expect(jsonLd).toContain('"price": "3997"');
    expect(jsonLd).toContain('"price": "14500"');
    expect(jsonLd).not.toContain('"price": "3500"');
    expect(jsonLd).not.toMatch(/Click-to-call|leftover site|One agent you run/);
    const consultationOffer = jsonLd.slice(
      jsonLd.indexOf('"name": "Consultation"'),
      jsonLd.indexOf('"name": "Pilot"'),
    );
    expect(consultationOffer).toContain('"@type": "UnitPriceSpecification"');
    expect(consultationOffer).toContain('"unitCode": "HUR"');
    expect(consultationOffer).toContain('"unitText": "hour"');
    expect(consultationOffer).toContain(
      'A paid session of 1 to 8 hours, on a video call, to scope your work.',
    );
    expect(consultationOffer).toContain('$300 per hour');
    const pilotOffer = jsonLd.slice(
      jsonLd.indexOf('"name": "Pilot"'),
      jsonLd.indexOf('"name": "Launch"'),
    );
    expect(pilotOffer).toContain(
      'RevealUI set up on one domain, with 1 Adapter: REST access for your assistant, a runbook and a local action log.',
    );
    expect(pilotOffer).toContain(PILOT_CREDIT_LINE);
    const launchOffer = jsonLd.slice(
      jsonLd.indexOf('"name": "Launch"'),
      jsonLd.indexOf('"name": "Adapter"'),
    );
    expect(launchOffer).toContain('Up to 4 Adapters, set up on one domain.');
    expect(launchOffer).toContain('You own the result.');
    expect(quote).toContain("DEFAULT_OUTCOME: Outcome = 'plan'");
    expect(quote).toContain("label: 'Consultation: $300/hr (1 to 8 hours on a video call)'");
    expect(quote).toContain("label: 'Pilot: $3,997 (one domain, 1 Adapter)'");
    expect(quote).toContain(
      "label: 'Launch: $14,500 (one domain, up to 4 Adapters, Owner Edition included)'",
    );
    expect(quote).toContain('Software licenses live separately on');
    expect(quote).not.toContain('outcome validation or proof of work. Licenses');
    expect(quote).not.toMatch(/free website/i);
  });

  it('does not print retired public SKU titles on public routes', () => {
    const files = [
      ...walk(path.join(repoRoot, 'app/routes')),
      ...walk(path.join(repoRoot, 'app/components')),
      ...walk(path.join(repoRoot, 'app/content')),
      path.join(repoRoot, 'app/lib/engagements.ts'),
      path.join(repoRoot, 'app/lib/quote.ts'),
      path.join(repoRoot, 'app/lib/fleet.ts'),
      path.join(repoRoot, 'app/lib/og-card.ts'),
      path.join(repoRoot, 'scripts/gen-og-card.mjs'),
      path.join(repoRoot, 'index.html'),
    ];
    const bannedTitles =
      /(?<!Live )(?<!paid )(?<!single )Working session|Written plan|Architecture artifact|(?<!including )Architecture Review|Launch package|Live page/i;
    const hits: string[] = [];
    for (const file of files) {
      const text = readFileSync(file, 'utf8');
      if (bannedTitles.test(text) || /\bHour\b/.test(text)) {
        hits.push(path.relative(repoRoot, file));
      }
    }
    expect(hits).toEqual([]);
  });

  it('keeps Guardrail as Process microcopy inside the three-offer ladder', () => {
    const hero = readFileSync(path.join(repoRoot, 'app/components/agency/Hero.tsx'), 'utf8');
    const home = readFileSync(path.join(repoRoot, 'app/routes/HomePage.tsx'), 'utf8');
    const process = readFileSync(path.join(repoRoot, 'app/routes/ProcessPage.tsx'), 'utf8');
    const guardrail = readFileSync(path.join(repoRoot, 'app/content/guardrail.ts'), 'utf8');
    const offers = readFileSync(path.join(repoRoot, 'app/lib/engagements.ts'), 'utf8');
    const teasers = readFileSync(
      path.join(repoRoot, 'app/components/agency/ServiceTeasers.tsx'),
      'utf8',
    );

    expect(hero).toContain(HERO_SHOP_LINE);
    expect(hero).toContain('<h1');
    expect(hero).toContain('{HERO_SHOP_LINE}');
    expect(hero).not.toMatch(/guardrail company/i);
    expect(hero).not.toMatch(/GUARDRAIL_HEADING/);
    expect(home).not.toMatch(/GUARDRAIL_HEADING|guardrail-agent/);

    expect(process).toContain('GUARDRAIL_HEADING');
    expect(process).toContain('GUARDRAIL_BODY');
    expect(process).toContain('id="guardrail-agent"');
    expect(process).toContain('<aside');
    expect(process).not.toContain('<article id="guardrail-agent"');

    expect(guardrail).toContain("GUARDRAIL_HEADING = 'Guardrail agent (template)'");
    expect(guardrail).toContain('checks configured claims');
    expect(guardrail).toContain(
      'Example lane ownership and pricing fields are illustrative rather than automatic controls',
    );
    expect(guardrail).toContain(
      'During Pilot or Launch scoping, we review which concrete checks and human approval gates your workflow actually requires.',
    );
    expect(guardrail).toContain('records enforcement results inside your action log');
    expect(guardrail).not.toContain('\u2014');
    expect(guardrail).not.toMatch(/\$3,?500/);
    expect(guardrail).not.toMatch(/RevDev|RevForge/i);
    expect(guardrail).not.toMatch(/SOC ?2 certified/i);
    expect(guardrail).not.toMatch(/Maryville/i);

    expect(offers).toContain("name: 'Consultation'");
    expect(offers).toContain("name: 'Pilot'");
    expect(offers).not.toContain("name: 'Proof Sprint'");
    expect(offers).toContain("name: 'Launch'");
    expect(offers).not.toMatch(/Guardrail/);
    expect(offers).not.toMatch(/\$3,?500/);
    expect(teasers).toContain('OFFER_CARDS');
    expect(teasers).not.toMatch(/Guardrail/);
  });

  it('defines startups on the homepage and keeps Auditor trust copy honest', () => {
    const app = readFileSync(path.join(repoRoot, 'app/App.tsx'), 'utf8');
    const who = readFileSync(
      path.join(repoRoot, 'app/components/agency/WhoStudioIsFor.tsx'),
      'utf8',
    );
    const home = readFileSync(path.join(repoRoot, 'app/routes/HomePage.tsx'), 'utf8');
    const footer = readFileSync(path.join(repoRoot, 'app/components/Footer.tsx'), 'utf8');
    const hero = readFileSync(path.join(repoRoot, 'app/components/agency/Hero.tsx'), 'utf8');
    const trust = readFileSync(path.join(repoRoot, 'app/content/trust.ts'), 'utf8');
    const offers = readFileSync(path.join(repoRoot, 'app/lib/engagements.ts'), 'utf8');

    expect(app).not.toMatch(/what-is-a-startup/);
    const heads = readFileSync(path.join(repoRoot, 'app/lib/route-documents.ts'), 'utf8');
    expect(heads).toContain('HOME_DOCUMENT_TITLE');
    expect(heads).toContain('HOME_META_DESCRIPTION');
    expect(app).toContain("routeMeta('/')");
    expect(HOME_DOCUMENT_TITLE).toBe(
      'Self-Hosted AI Agent Setup on Your Own Domain | RevealUI Studio',
    );
    expect(HOME_META_DESCRIPTION).toBe(
      'RevealUI Studio sets up governed AI agents on a self-hosted runtime on your own domain. Scoped directly with the founder, handed over with a runbook and a local action log.',
    );
    expect(HOME_META_DESCRIPTION).not.toMatch(/free|\$\d/i);
    expect(HOME_OG_TITLE).toBe('We build where your AI agents run, and hand you the keys.');
    expect(HOME_OG_DESCRIPTION).toBe(
      'RevealUI Studio scopes one job with you, wires your agent into the tools you already use, and hands over the keys with a runbook and a local action log.',
    );
    expect(HOME_OG_DESCRIPTION).not.toMatch(/free|\$\d/i);
    expect(HOME_H1_VARIANT).toBe('h1-studio-keys-20261226');
    expect(HOME_META_DESCRIPTION).not.toContain('Powerful + safe');
    expect(HOME_META_DESCRIPTION).not.toContain(HERO_SHOP_LINE);
    expect(HOME_DOCUMENT_TITLE).not.toContain('Tired of');
    expect(app).not.toContain('The agentic runtime startups operate on their own domain');
    expect(home).toContain('WhoStudioIsFor');
    expect(home).toContain('TrustRoadmap');
    expect(who).toContain("'Built for teams that want control, not another rented platform.'");
    expect(who).toContain("STUDIO_FOR_GOOD_FIT_LABEL = 'Good fit'");
    expect(who).toContain("STUDIO_FOR_NOT_FIT_LABEL = 'Not a fit'");
    expect(who).toMatch(/one high-value workflow running reliably/);
    expect(who).toMatch(/clean production boundaries, a runbook, and an action log/);
    expect(who).toMatch(/when something breaks|human review/);
    expect(who).toMatch(/hosted vendor to hold their keys/);
    expect(who).not.toMatch(/Jobber swap/);
    expect(who).not.toMatch(/SOC ?2 certified|SOC2 ready|\baudited\b|SOC 2 compliant/i);
    expect(who).not.toMatch(/Fortune 500|high-stakes|regulated|mission-driven/i);

    expect(trust).toContain('Your runtime, your domain, your accounts.');
    expect(trust).toContain('Inspect the public source code and documentation');
    expect(trust).toContain('does not currently have an independent SOC 2 report');
    expect(trust).toContain('Those reports cover the underlying providers, not RevealUI Studio.');
    expect(trust).toContain('An independent assessment is not currently scheduled.');
    expect(trust).toContain('What is your SOC 2 roadmap?');
    expect(findBannedToolNames(trust)).toEqual([]);
    expect(trust).not.toMatch(/We are SOC ?2 certified|SOC2 ready|In audit/i);
    expect(footer).not.toMatch(/SOC ?2/);
    expect(footer).not.toMatch(/Fortune 500/);
    expect(hero).not.toMatch(/SOC ?2|certified|ISO 27001/i);
    expect(hero).not.toMatch(/Fortune 500/);

    expect(offers).toContain("tagline: 'RevealUI set up on one domain, with 1 Adapter.'");
  });

  it('lists the process page in the public sitemap', () => {
    const sitemap = readFileSync(path.join(repoRoot, 'public/sitemap.xml'), 'utf8');
    expect(sitemap).toContain('https://revealuistudio.com/process');
    expect(sitemap).toContain('https://revealuistudio.com/proof-gap');
    expect(sitemap).toContain('https://revealuistudio.com/consultation/book');
  });

  it('does not sell Contents or Videos as a live Studio CMS', () => {
    const files = [
      path.join(repoRoot, 'index.html'),
      path.join(repoRoot, 'app/App.tsx'),
      path.join(repoRoot, 'app/components/agency/Hero.tsx'),
      path.join(repoRoot, 'app/components/agency/QuoteCalculator.tsx'),
      path.join(repoRoot, 'app/components/agency/RevealFleet.tsx'),
      path.join(repoRoot, 'app/components/agency/ServiceTeasers.tsx'),
      path.join(repoRoot, 'app/lib/engagements.ts'),
      path.join(repoRoot, 'app/lib/quote.ts'),
      path.join(repoRoot, 'app/routes/AboutPage.tsx'),
      path.join(repoRoot, 'app/routes/HomePage.tsx'),
      path.join(repoRoot, 'app/routes/ProcessPage.tsx'),
      path.join(repoRoot, 'app/routes/ProofGapPage.tsx'),
      path.join(repoRoot, 'app/routes/ServicesPage.tsx'),
      path.join(repoRoot, 'app/content/proof-gap.ts'),
    ];
    const banned = /live Contents|Contents CMS|Videos CMS|unlimited admin collections/i;
    const hits: string[] = [];
    for (const file of files) {
      if (banned.test(readFileSync(file, 'utf8'))) {
        hits.push(path.relative(repoRoot, file));
      }
    }
    expect(hits).toEqual([]);
  });

  it('does not use relative product admin or signup paths', () => {
    const files = [...walk(path.join(repoRoot, 'app')), path.join(repoRoot, 'index.html')];
    const relativeAdmin = /(?:href|to)=['"`]\/(?:admin|signup|login)\b/;
    const hits: string[] = [];
    for (const file of files) {
      if (relativeAdmin.test(readFileSync(file, 'utf8'))) {
        hits.push(path.relative(repoRoot, file));
      }
    }
    expect(hits).toEqual([]);
  });

  it('names Knowledge Graph as runtime honesty, never a fourth cash-ladder SKU', () => {
    const offers = readFileSync(path.join(repoRoot, 'app/lib/engagements.ts'), 'utf8');
    const quote = readFileSync(path.join(repoRoot, 'app/lib/quote.ts'), 'utf8');
    const jsonLd = readFileSync(path.join(repoRoot, 'index.html'), 'utf8');
    const hero = readFileSync(path.join(repoRoot, 'app/components/agency/Hero.tsx'), 'utf8');
    expect(offers).toContain("name: 'Consultation'");
    expect(offers).toContain("name: 'Pilot'");
    expect(offers).toContain("name: 'Launch'");
    expect(offers).not.toMatch(/name: 'Knowledge Graph'/);
    expect(offers).toContain('Up to 4 Adapters, set up on one domain');
    expect(PUBLIC_OFFERS).toHaveLength(3);
    expect(quote).toContain("label: 'Consultation: $300/hr (1 to 8 hours on a video call)'");
    expect(quote).toContain("label: 'Pilot: $3,997 (one domain, 1 Adapter)'");
    expect(quote).toContain(
      "label: 'Launch: $14,500 (one domain, up to 4 Adapters, Owner Edition included)'",
    );
    expect(quote).not.toMatch(/Knowledge Graph/);
    expect(quote).not.toMatch(/RevMind/);
    expect(jsonLd).not.toContain('"name": "Knowledge Graph"');
    expect(hero).not.toMatch(/Knowledge Graph/);
    expect(hero).not.toMatch(/RevMind/);
    expect(offers).not.toMatch(/Knowledge Graph \$\d/);
    expect(jsonLd).not.toMatch(/Knowledge Graph \$\d/);
  });

  it('308s leftover catalog paths to the homepage calculator', () => {
    const vercel = JSON.parse(readFileSync(path.join(repoRoot, 'vercel.json'), 'utf8')) as {
      redirects: { source: string; destination: string; permanent: boolean }[];
    };
    const hops = vercel.redirects.filter((rule) =>
      ['/pricing', '/products', '/catalog'].includes(rule.source),
    );
    expect(hops).toHaveLength(3);
    for (const hop of hops) {
      expect(hop.destination).toBe('/#calculator');
      expect(hop.permanent).toBe(true);
    }
  });

  it('does not ship an em dash in buyer-facing studio copy', () => {
    const files = [
      'index.html',
      'app/components/agency/Hero.tsx',
      'app/content/proof-gap.ts',
      'app/content/receipt.ts',
      'app/lib/quote.ts',
    ];
    const emDash = /\u2014|&mdash;|&#8212;|&#x2014;/i;
    const hits = files.filter((file) =>
      emDash.test(readFileSync(path.join(repoRoot, file), 'utf8')),
    );
    expect(hits).toEqual([]);
  });

  it('wires the proof-gap checklist as a soft lead-magnet gate', () => {
    const app = readFileSync(path.join(repoRoot, 'app/App.tsx'), 'utf8');
    const page = readFileSync(path.join(repoRoot, 'app/routes/ProofGapPage.tsx'), 'utf8');
    const copy = readFileSync(path.join(repoRoot, 'app/content/proof-gap.ts'), 'utf8');
    const footer = readFileSync(path.join(repoRoot, 'app/components/Footer.tsx'), 'utf8');
    const hero = readFileSync(path.join(repoRoot, 'app/components/agency/Hero.tsx'), 'utf8');
    const pdf = readFileSync(path.join(repoRoot, 'public/proof-gap-checklist.pdf'));
    const vercel = JSON.parse(readFileSync(path.join(repoRoot, 'vercel.json'), 'utf8')) as {
      rewrites: { source: string; destination: string }[];
    };

    expect(app).toContain('PROOF_GAP_PATH');
    expect(app).toContain('ProofGapPage');
    const heads = readFileSync(path.join(repoRoot, 'app/lib/route-documents.ts'), 'utf8');
    expect(heads).toContain('PROOF_GAP_DOCUMENT_TITLE');
    expect(heads).toContain('PROOF_GAP_META_DESCRIPTION');
    expect(copy).toContain("PROOF_GAP_H1 = 'Can you prove what your agents did last week?'");
    expect(copy).toContain("PROOF_GAP_DOCUMENT_TITLE = 'Proof-gap checklist | RevealUI Studio'");
    expect(copy).toContain("PROOF_GAP_CTA = 'Ask about a checklist review'");
    expect(copy).toContain('An action record names who acted');
    expect(PROOF_GAP_LADDER).toContain(`${PILOT.name} ${PILOT.price}`);
    expect(PROOF_GAP_LADDER).toContain(`${LAUNCH.name} ${LAUNCH.price}`);
    expect(PROOF_GAP_LADDER).toContain(`${CARE.name} ${CARE.price}`);
    expect(PROOF_GAP_LADDER).toContain(STAGE_B_PRICE);
    expect(copy).toContain('PILOT.price');
    expect(copy).toContain('CARE.price');
    expect(copy).toContain('Pilot ($3,997)');
    expect(copy).toContain(
      'This checklist is a planning aid, not a certification or validated risk score.',
    );
    expect(copy).not.toMatch(/Request a quote/);
    expect(copy).not.toMatch(/revolutionize|empower|seamless/i);
    expect(copy).not.toMatch(/RevMind/);
    expect(copy).not.toMatch(/Architecture-as-Consultation/);
    expect(findBannedToolNames(copy)).toEqual([]);
    expect(page).toContain('PROOF_GAP_H1');
    expect(page).toContain('ProofGapForm');
    expect(footer).toContain('PROOF_GAP_PATH');
    expect(footer).toContain('PROOF_GAP_OFFER_NAME');
    expect(hero).not.toContain('Can you prove what your agents did last week?');
    expect(pdf.subarray(0, 5).equals(Buffer.from('%PDF-'))).toBe(true);
    const pdfText = pdfPageText(pdf);
    expect(pdfText).toContain('Proof-gap checklist');
    expect(pdfText).toContain('RevealUI Studio');
    expect(pdfText).toMatch(/RevealUI Studio \\267 Proof-gap checklist/);
    expect(pdfText).toContain('Pilot $3,997');
    expect(pdfText).toContain('Launch $14,500');
    expect(pdfText).not.toMatch(/Proof Sprint|\$0 gifts|Asset unlocked for Joshua/i);
    expect(pdfText).not.toMatch(/free 30-minute/i);
    expect(pdfText).not.toMatch(/30-minute intro/i);
    expect(pdfText).not.toMatch(/HOLD public|Joshua OK|Media Manager|agency#204|publish OK/i);
    expect(pdfText).not.toContain('\\227');
    expect(pdfText).not.toContain('\u2014');
    expect(findBannedToolNames(pdfText)).toEqual([]);
    expect(
      vercel.rewrites.some(
        (rule) =>
          rule.source === '/proof-gap-checklist.pdf' &&
          rule.destination === '/proof-gap-checklist.pdf',
      ),
    ).toBe(true);
  });

  it('keeps competitor product brands out of the proof-gap checklist', () => {
    const copy = readFileSync(path.join(repoRoot, 'app/content/proof-gap.ts'), 'utf8');
    const pdfText = pdfPageText(
      readFileSync(path.join(repoRoot, 'public/proof-gap-checklist.pdf')),
    );

    expect(copy).toContain('You know which service or component operates the critical path');
    expect(copy).toContain(
      'You’re not one undocumented glue automation away from “nobody knows how leads get booked”',
    );
    expect(copy).toContain('Glue automation owns the revenue path; agents are a side demo.');
    expect(copy).toContain(
      'This checklist is a planning aid, not a certification or validated risk score.',
    );
    expect(findBannedToolNames(copy)).toEqual([]);
    expect(copy).not.toMatch(/\u2014/);
    expect(pdfText).toContain('which service or component operates the critical path');
    expect(pdfText).toContain('one undocumented glue automation');
    expect(pdfText).toContain('Glue automation owns the revenue path');
    expect(findBannedToolNames(pdfText)).toEqual([]);
    expect(pdfText).not.toContain('\u2014');
  });
});
