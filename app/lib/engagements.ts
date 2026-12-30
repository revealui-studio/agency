/**
 * Public studio offers for revealuistudio.com.
 *
 * Stranger-facing ladder (2026-09-26): Consultation, Pilot, Launch.
 * Pilot is $3,997 and includes 1 Adapter. Launch is the published contracts
 * list and includes up to 4 Adapters. Proof Sprint is retired as the public
 * middle name. Architecture stays inside Launch.
 *
 * Adapter is a public add-on at $2,997 (one tool category per unit). It is
 * not a fourth homepage card and is not sold alone.
 *
 * Care is an optional export and is not on the homepage trio. A scoped
 * Adapter can attach while the buyer is on Care.
 *
 * Fleet Stamp, Custom Build, and AI Integration stay in this file as
 * internal records (case-study shapes, future private use). They must not
 * be imported by homepage, nav, or pricing surfaces.
 */

import { LAUNCH_PACKAGE_PRICE } from '@revealui/contracts/pricing';

/**
 * Monorepo counts for public proof points. Source: MARKETING_METRICS.md §1
 * in the revealui monorepo (cross-checked against package manifests 2026-09-29).
 * Bump only after that SSOT moves.
 */
export const RUNTIME_METRICS = {
  // Pinned to revealui docs/MARKETING_METRICS.md §1 (verified 2026-09-29).
  packages: 33,
  mit: 26,
  fsl: 5,
} as const;

export type PublicOfferId = 'consultation' | 'pilot' | 'launch-package';

export interface PublicOffer {
  readonly id: PublicOfferId;
  readonly name: string;
  /** Bare price string, e.g. "$300". */
  readonly price: string;
  readonly tagline: string;
  readonly description: string;
  readonly includes: readonly string[];
  readonly notIncluded: readonly string[];
  readonly payment: string;
}

export const CONSULTATION_PRICE = '$300' as const;
/** Advertised session scope. A share URL or the Domain add-on is not part of this promise. */
export const CONSULTATION_DELIVERABLE =
  'Scoped follow-up emails (Pending, Resolved, and Cancelled statuses) and an Action Asset Bundle, all within booked hours.' as const;
export const PILOT_PRICE = '$3,997' as const;

/** Published Launch list from `@revealui/contracts/pricing` (0.12.0 is $14,500). */
export const LAUNCH_PRICE = LAUNCH_PACKAGE_PRICE;

/** Each extra root domain is $297 (Owner Edition, Pilot, and Launch). Pilot and Launch each include setup on one domain. The first domain is not charged as a Domain add-on. Not a homepage SKU. SKU id stays stage-b. */
export const STAGE_B_PRICE = '$297' as const;
/** List price in cents. Matches STAGE_B_PRICE. */
export const STAGE_B_CENTS = 29_700 as const;
/** Pilot and Launch each include setup on one domain. Each extra root domain is $297 (Owner Edition, Pilot, and Launch). */
export const SETUP_ON_ONE_DOMAIN =
  'Pilot and Launch each include setup on one domain. Each extra root domain is $297 (Owner Edition, Pilot, and Launch).' as const;
/** Extra-domain list line. Not charged on the first domain. */
export const EXTRA_DOMAIN_LINE =
  'Each extra root domain is $297 (Owner Edition, Pilot, and Launch).' as const;
/** Studio add-ons line from the locked master offer. */
export const ADDONS_LINE =
  'Adapter $2,997 (added to Pilot, Launch or Care; never sold alone). Each extra root domain is $297 (Owner Edition, Pilot, and Launch).' as const;
/** Buyer line for an extra domain. */
export const DOMAIN_ADD_ON_LINE_ITEM = EXTRA_DOMAIN_LINE;

export const CARE_PRICE = '$1,997/mo' as const;

/** One tool category. Extras, or a scoped Adapter while on Care. Not sold alone. */
export const ADAPTER_PRICE = '$2,997' as const;
export const ADAPTER_CENTS = 299_700 as const;
export const ADAPTER_INCLUDED_ON_PILOT = 1 as const;
export const ADAPTER_INCLUDED_ON_LAUNCH = 4 as const;

/** Categorical tool names only. No vendor or competitor company brands. */
export const ADAPTER_CATEGORIES =
  'field-service CRM / estimating / dispatch, gallery / proofing, shopping cart, phone / SMS, calendar, payments / wallets, or labs / fulfillment' as const;

export const CONSULTATION = {
  id: 'consultation',
  name: 'Consultation',
  price: CONSULTATION_PRICE,
  tagline: 'A paid session of 1 to 8 hours, on a video call, to scope your work.',
  description: 'A paid session of 1 to 8 hours, on a video call, to scope your work.',
  includes: ['A paid session of 1 to 8 hours, on a video call, to scope your work.'],
  notIncluded: [
    'A free Pilot',
    'An Adapter sold alone',
    'An unpaid build',
    'An Architecture dump',
    'Chatbot SaaS',
  ],
  payment: 'Pay $300 per hour when you book the slot. Tax $0. No holdback.',
} as const satisfies PublicOffer;

/** Locked Pilot credit sentence. Use this wherever the credit is described. */
export const PILOT_CREDIT_LINE =
  '100% of the Pilot price credits to Launch within 45 days.' as const;

export const OWNER_EDITION_POLICY_EXTRA_DOMAIN =
  'Each extra root domain is $297 (Owner Edition, Pilot, and Launch).' as const;
export const OWNER_EDITION_POLICY_LAUNCH =
  'Launch includes Owner Edition for your domain, with the first year of updates and support.' as const;
export const OWNER_EDITION_POLICY_CARE =
  'Care includes Owner Edition updates and support.' as const;
export const OWNER_EDITION_POLICY_PILOT = 'Add Owner Edition at Pilot checkout.' as const;

export const PILOT = {
  id: 'pilot',
  name: 'Pilot',
  price: PILOT_PRICE,
  tagline: 'RevealUI set up on one domain, with 1 Adapter.',
  description:
    'RevealUI set up on one domain, with 1 Adapter: REST access for your assistant, a runbook and a local action log. 100% of the Pilot price credits to Launch within 45 days. Add Owner Edition, a one-time license for your domain, at Pilot checkout.',
  includes: [
    'RevealUI set up on one domain',
    '1 Adapter',
    PILOT_CREDIT_LINE,
    'Add Owner Edition at Pilot checkout',
  ],
  notIncluded: [
    'A second site',
    'A second Adapter at list price',
    'Hosted chatbot SaaS',
    'Product licenses',
  ],
  payment: `Invoice $3,997 before we start. You keep the site if you walk. ${PILOT_CREDIT_LINE}`,
} as const satisfies PublicOffer;

export const LAUNCH = {
  id: 'launch-package',
  name: 'Launch',
  price: LAUNCH_PRICE,
  tagline: 'Up to 4 Adapters, set up on one domain.',
  description:
    'Up to 4 Adapters, set up on one domain. Launch includes Owner Edition for your domain, with the first year of updates and support. You own the result.',
  includes: [
    'Up to 4 Adapters',
    'Set up on one domain',
    'Owner Edition for your domain, with the first year of updates and support',
    'You own the result',
  ],
  notIncluded: [
    `Care (${CARE_PRICE}), which is optional`,
    'A fifth Adapter at list price',
    'A multi-month platform',
    'An “AI” headline',
  ],
  payment: 'Half now, half on delivery.',
} as const satisfies PublicOffer;

/** The only three offers strangers should see on the homepage cards. */
export const PUBLIC_OFFERS = [CONSULTATION, PILOT, LAUNCH] as const;

/**
 * Public add-on. Not in PUBLIC_OFFERS. Pilot includes 1. Launch includes up to 4.
 * $2,997 buys an extra, or a scoped Adapter while on Care ($1,997/mo). Refuse Adapter-only.
 */
export const ADAPTER_CARE_HELP =
  `Scoped Adapter while on Care (${CARE_PRICE}). ${ADAPTER_PRICE}. One tool category.` as const;

/** Preferred calculator label. One tool category, one custom integration. */
export const ADAPTER_CALC_LABEL = 'Adapter: one tool category, one custom integration' as const;

export const ADAPTER_DEFINITION =
  'An Adapter is one custom integration between your RevealUI and one tool category, built by the Studio inside Pilot, Launch or Care. Your assistant reaches it through the REST API with a token you can revoke, and you get a runbook and a local action log.' as const;

export const ADAPTER = {
  id: 'adapter',
  name: 'Adapter',
  price: ADAPTER_PRICE,
  tagline: 'One tool category on Pilot, Launch, or Care.',
  description: `${ADAPTER_DEFINITION} Pilot includes 1. Launch includes up to 4. List price is for extras. ${ADAPTER_CARE_HELP} Not sold alone.`,
} as const;

/** Adapter is how one tool category stays on Pilot, Launch, or Care. */
export const ADAPTER_ROLE = ADAPTER_DEFINITION;

/**
 * Optional monthly care. Export is allowed. Do not add this to PUBLIC_OFFERS
 * or the stranger homepage trio.
 */
export const CARE = {
  id: 'care',
  name: 'Care',
  price: CARE_PRICE,
  optional: true,
  tagline: 'Monitoring, incident help, and priority support during business hours.',
  description:
    'Monitoring, incident help, and priority support during business hours. Care includes Owner Edition updates and support.',
  note: 'Monitoring, incident help, and priority support during business hours. Care includes Owner Edition updates and support.',
} as const;

/** Contact topic and calculator option. Price comes from CARE_PRICE. */
export const CARE_PUBLIC_LABEL = `${CARE.name} ${CARE.price}` as const;

/**
 * Internal product lanes. Do not import from homepage, nav, or pricing.
 * Case-study types still reference these shapes.
 */
export const FLEET_STAMP = {
  id: 'fleet-stamp',
  name: 'Fleet Stamp',
  price: '$25,000',
  startsFrom: true,
} as const;

export const CUSTOM_BUILD = {
  id: 'custom-build',
  name: 'Custom Build',
  price: '$50,000',
  startsFrom: true,
} as const;

export const AI_INTEGRATION = {
  id: 'ai-integration',
  name: 'AI Integration',
  price: 'Fixed-bid',
  startsFrom: false,
} as const;
