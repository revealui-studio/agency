import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LAUNCH_PACKAGE_PRICE } from '@revealui/contracts/pricing';
import { describe, expect, it } from 'vitest';
import {
  ADAPTER,
  ADAPTER_CALC_LABEL,
  ADAPTER_CARE_HELP,
  ADAPTER_CATEGORIES,
  ADAPTER_CENTS,
  ADAPTER_DEFINITION,
  ADAPTER_PRICE,
  ADAPTER_ROLE,
  CARE_PRICE,
  CONSULTATION,
  CUSTOM_BUILD,
  FLEET_STAMP,
  LAUNCH,
  LAUNCH_PRICE,
  PILOT,
  PUBLIC_OFFERS,
  RUNTIME_METRICS,
} from '@/lib/engagements';

describe('public studio offers', () => {
  it('exposes only the three locked stranger-facing SKUs', () => {
    expect(PUBLIC_OFFERS.map((offer) => offer.id)).toEqual([
      'consultation',
      'pilot',
      'launch-package',
    ]);
    expect(PUBLIC_OFFERS.map((offer) => offer.name)).toEqual(['Consultation', 'Pilot', 'Launch']);
    expect(CONSULTATION.name).toBe('Consultation');
    expect(CONSULTATION.price).toBe('$300');
    expect(CONSULTATION.includes).toEqual([
      'A paid session of 1 to 8 hours, on a video call, to scope your work.',
    ]);
    expect(PILOT.name).toBe('Pilot');
    expect(PILOT.price).toBe('$3,997');
    expect(LAUNCH.name).toBe('Launch');
    expect(LAUNCH.price).toBe('$14,500');
  });

  it('reads Launch from the published contracts list', () => {
    expect(LAUNCH_PACKAGE_PRICE).toBe('$14,500');
    expect(LAUNCH_PRICE).toBe(LAUNCH_PACKAGE_PRICE);
    expect(LAUNCH.price).toBe(LAUNCH_PACKAGE_PRICE);
    expect(PILOT.price).toBe('$3,997');
    const source = readFileSync(
      path.join(path.dirname(fileURLToPath(import.meta.url)), '../engagements.ts'),
      'utf8',
    );
    expect(source).toContain("from '@revealui/contracts/pricing'");
    expect(source).not.toContain('TODO(offer-lock)');
    expect(source).not.toMatch(/LAUNCH_PRICE = '\$14,500'/);
  });

  it('does not list internal product lanes on the public menu', () => {
    const names = PUBLIC_OFFERS.map((offer) => offer.name);
    expect(names).not.toContain(FLEET_STAMP.name);
    expect(names).not.toContain(CUSTOM_BUILD.name);
    expect(names).not.toContain('AI Integration');
    expect(names).not.toContain('Architecture Review');
    expect(names).not.toContain('Hour');
    expect(names).not.toContain('Written plan');
    expect(names).not.toContain('Architecture artifact bundle and review');
    expect(names).not.toContain('Working session');
    expect(names).not.toContain('Live page');
    expect(names).not.toContain('Launch package');
    expect(names).not.toContain('Guardrail');
    expect(names).not.toContain('Guardrail agent');
    expect(names).not.toContain('Guardrail agent (template)');
    expect(names).not.toContain('Knowledge Graph');
    expect(PILOT.tagline).toBe('RevealUI set up on one domain, with 1 Adapter.');
    expect(PILOT.description).toMatch(/RevealUI set up on one domain, with 1 Adapter/);
    expect(PILOT.description).toMatch(/1 Adapter/);
    expect(PILOT.description).toContain(
      '100% of the Pilot price credits to Launch within 45 days.',
    );
    expect(PILOT.description).not.toMatch(/\bdomain pack\b/i);
    expect(PILOT.includes).toContain('RevealUI set up on one domain');
    expect(PILOT.description).toMatch(/45 days/i);
    expect(PILOT.description).not.toMatch(/written plan/i);
    expect(PILOT.description).not.toMatch(/\bdemo\b/i);
    expect(PILOT.description).not.toMatch(/\bSpec\b/);
    expect(PILOT.description).not.toMatch(/Proof Sprint/);
    expect(LAUNCH.description).toMatch(/Up to 3 Adapters, set up on one domain/);
    expect(LAUNCH.includes).toContain('Up to 3 Adapters');
    expect(LAUNCH.includes).toContain('Set up on one domain');
    expect(PUBLIC_OFFERS).toHaveLength(3);
    expect(LAUNCH.description).not.toMatch(/\$\d/);
  });

  it('keeps honest payment terms and does not sell live-or-holdback', () => {
    expect(LAUNCH.payment).toBe('Half now, half on delivery.');
    expect(LAUNCH.payment).not.toMatch(/four tests/i);
    expect(LAUNCH.payment).not.toMatch(/signup-to-paid/i);
    expect(LAUNCH.payment).not.toMatch(/first half back/i);
    expect(LAUNCH.payment).not.toMatch(/keep the stack/i);
    expect(LAUNCH.payment).not.toMatch(/make-good/i);
    expect(CONSULTATION.payment).toContain('No holdback');
    expect(CONSULTATION.payment).toContain('Pay $300 per hour when you book the slot');
    expect(CONSULTATION.payment).not.toContain('first half back');
    expect(PILOT.payment).toContain('100% of the Pilot price credits to Launch');
    expect(PILOT.payment).toContain('45 days');
    expect(PILOT.payment).toContain('You keep the site if you walk');
    expect(PILOT.payment).not.toContain('first half back');
    expect(PILOT.payment).not.toContain('holdback');
  });

  it('prices Adapter as an add-on that is not a fourth homepage card', () => {
    expect(PUBLIC_OFFERS.map((offer) => offer.name)).not.toContain(ADAPTER.name);
    expect(ADAPTER.price).toBe(ADAPTER_PRICE);
    expect(ADAPTER.price).toBe('$2,497');
    expect(ADAPTER_CENTS).toBe(249_700);
    expect(PILOT.description).toMatch(/with 1 Adapter/);
    expect(LAUNCH.description).toMatch(/Up to 3 Adapters/);
    expect(ADAPTER.description).toMatch(/Not sold alone/);
    expect(ADAPTER.description).toMatch(/while on Care \(\$1,997\/mo\)/);
    expect(ADAPTER_CARE_HELP).toBe(
      'Scoped Adapter while on Care ($1,997/mo). $2,497. One tool category.',
    );
    expect(ADAPTER_CALC_LABEL).toBe('Adapter: one tool category, one custom integration');
    expect(LAUNCH.notIncluded).toContain(`Care (${CARE_PRICE}), which is optional`);
    expect(ADAPTER_ROLE).toBe(
      'An Adapter is one custom integration between your RevealUI and one tool category, built by the Studio inside Pilot, Launch or Care. Your agents can call it, reads and writes are governed where scoped, agent tool calls and tasks leave receipts you can check, and you get a runbook.',
    );
    expect(ADAPTER_ROLE).not.toMatch(/MCP/i);
    expect(ADAPTER_ROLE).not.toMatch(/leak|lead desk/);
    expect(ADAPTER_ROLE).not.toMatch(/\u2014/);
    expect(ADAPTER_CATEGORIES).toBe(
      'field-service CRM / estimating / dispatch, gallery / proofing, shopping cart, phone / SMS, calendar, payments / wallets, or labs / fulfillment',
    );
    expect(ADAPTER.description).toBe(
      `${ADAPTER_DEFINITION} Pilot includes 1. Launch includes up to 3. List price is for extras. ${ADAPTER_CARE_HELP} Not sold alone.`,
    );
    expect(ADAPTER.description).not.toMatch(/MCP/i);
    expect(ADAPTER.description).not.toMatch(/\u2014/);
    expect(ADAPTER.tagline).toBe('One tool category on Pilot, Launch, or Care.');
  });

  it('pins monorepo metrics to MARKETING_METRICS §1 (2026-09-29)', () => {
    expect(RUNTIME_METRICS.packages).toBe(33);
    expect(RUNTIME_METRICS.mit).toBe(26);
    expect(RUNTIME_METRICS.fsl).toBe(5);
    expect(RUNTIME_METRICS.mit + RUNTIME_METRICS.fsl).toBeLessThanOrEqual(RUNTIME_METRICS.packages);
  });
});
