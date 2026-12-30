// Demonstration content for the homepage receipt motif.
// Static timestamps only (never Date.now()). Not live production data.
// Shows how a studio engagement runs: Consultation booked, $300 Consultation
// paid when booked, Action Asset Bundle delivered, audit-log records the receipt. No customer
// name, no case study, no invented company.

import type { AuditEvent } from '@revealui/presentation';

export const RECEIPT_HERO_TITLE = 'Local action log (sample record)' as const;

export const RECEIPT_HERO_LINES: readonly AuditEvent[] = [
  {
    ts: '09:00:12',
    actor: 'calendar',
    action: 'booked',
    object: 'a Consultation',
  },
  {
    ts: '09:42:08',
    actor: 'studio',
    action: 'paid',
    object: 'Consultation $300/hr',
  },
  {
    ts: '11:15:03',
    actor: 'studio',
    action: 'delivered',
    object: 'scoped follow-up emails and an Action Asset Bundle',
  },
  {
    ts: '11:15:07',
    actor: 'audit-log',
    action: 'recorded',
    object: 'the receipt',
    refId: 'rcpt_demo1',
  },
] as const;

export const RECEIPT_HERO_INTEGRITY = {
  kind: 'sha256',
  value: '4c1a…9e20',
} as const;

// Sample-record caption and integrity note under the homepage action log panel.
export const RECEIPT_HERO_CAPTION = {
  text: 'Every supported agent action records who acted, what changed, and when, on your own domain.',
  link: { label: 'How we work →', href: '/process' },
} as const;

export const RECEIPT_HERO_INTEGRITY_NOTE =
  'An action record lets you inspect what ran. It does not by itself verify that a business outcome was correct.' as const;
