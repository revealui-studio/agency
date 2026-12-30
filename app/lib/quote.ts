/**
 * Studio quote calculator.
 *
 * Studio quotes only. Product licenses live on revealui.com.
 * This site defaults to Studio ("Studio implements with me") instead of
 * self-host ("I self-host (product site)"), and defaults the outcome to
 * Pilot. Self-host hops to the product site. No fleet math. No product SKUs.
 * Public word PROOF means a receipted action, not outcome validation.
 * Adapter is an add-on. It is not an outcome, and it is not sold alone.
 */

import {
  CONSULTATION_HOUR_OPTIONS,
  consultationDueCents,
  consultationHourCount,
  consultationHourLabel,
  DEFAULT_CONSULTATION_HOURS,
} from '@/lib/consultation-hours';
import { DOMAIN_ADD_ON_LABEL } from '@/lib/domain-pack';
import {
  ADAPTER,
  ADAPTER_CALC_LABEL,
  ADAPTER_CARE_HELP,
  ADAPTER_CATEGORIES,
  ADAPTER_CENTS,
  ADAPTER_INCLUDED_ON_LAUNCH,
  ADAPTER_INCLUDED_ON_PILOT,
  ADAPTER_ROLE,
  CARE,
  CONSULTATION,
  DOMAIN_ADD_ON_LINE_ITEM,
  EXTRA_DOMAIN_LINE,
  LAUNCH,
  PILOT,
  SETUP_ON_ONE_DOMAIN,
  STAGE_B_PRICE,
} from '@/lib/engagements';
import { formatUsdFromCents } from '@/lib/money';
import { PRODUCT_SITE_URL } from '@/lib/site';

export type Hoster = 'self-host' | 'studio';
export type Outcome = 'consultation' | 'plan' | 'launch' | 'care';
export type Places = 'one' | 'many';

export { CONSULTATION_HOUR_OPTIONS, consultationHourLabel, DEFAULT_CONSULTATION_HOURS };

export const DEFAULT_HOSTER: Hoster = 'studio';
export const DEFAULT_OUTCOME: Outcome = 'plan';
export const DEFAULT_PLACES: Places = 'one';

export const HOSTER_OPTIONS = [
  { value: 'self-host', label: 'I self-host (go to revealui.com)' },
  { value: 'studio', label: 'Studio implements with me' },
] as const satisfies readonly { value: Hoster; label: string }[];

export const OUTCOME_OPTIONS = [
  { value: 'consultation', label: 'Consultation: $300/hr (1 to 8 hours on a video call)' },
  {
    value: 'plan',
    label: 'Pilot: $3,997 (one domain, 1 Adapter)',
  },
  {
    value: 'launch',
    label: 'Launch: $14,500 (one domain, up to 4 Adapters, Owner Edition included)',
  },
  { value: 'care', label: 'Care: $1,997/mo (optional ongoing support)' },
] as const satisfies readonly { value: Outcome; label: string }[];

export const PLACES_OPTIONS = [
  { value: 'one', label: 'One business, one domain' },
  { value: 'many', label: 'More than one domain ($297 per extra root domain)' },
] as const satisfies readonly { value: Places; label: string }[];

export const QUOTE_CALCULATOR_HEADING = 'Find your starting point.' as const;

export const QUOTE_CALCULATOR_LEAD =
  'Choose whether you want to self-host or have the Studio build with you, pick the outcome you need, and select your site count. The estimate reflects our published Studio prices. Software licenses live separately on' as const;

/** Link target for the calculator lead. */
export const QUOTE_CALCULATOR_LEAD_LINK = {
  label: 'revealui.com',
  href: 'https://revealui.com/pricing',
} as const;

/** Calculator footer note. */
export const QUOTE_CALCULATOR_FOOTER_NOTE =
  'Every Studio engagement begins with written scope agreement before work starts. No hidden fees, no token markups.' as const;

export const CONSULTATION_QUOTE_DETAIL =
  'A paid session of 1 to 8 hours, on a video call, to scope your work. Pay $300 per hour when you book the slot.' as const;

export const PROOF_QUOTE_DETAIL =
  'RevealUI set up on one domain, with 1 Adapter: REST access for your assistant, a runbook and a local action log. 100% of the Pilot price credits to Launch within 45 days. Add Owner Edition, a one-time license for your domain, at Pilot checkout.' as const;

export const CARE_QUOTE_DETAIL = CARE.description;

export const LAUNCH_QUOTE_DETAIL =
  'Up to 4 Adapters, set up on one domain. Launch includes Owner Edition for your domain, with the first year of updates and support. You own the result.' as const;

export const QUOTE_OWNERSHIP = [
  'You own the accounts and the data.',
  'Review the software licenses, service dependencies, and maintenance responsibilities before choosing your setup.',
] as const;

export const QUOTE_INTRO_LINE = 'Want a human? Book a Consultation.' as const;

export const SELF_HOST_HANDOFF = 'Self-host licenses are on revealui.com.' as const;

export const INTRO_HEADING = 'More than one site: book a Consultation' as const;

export const INTRO_BODY =
  'Multi-site is not a calculator quote. We scope it on a Consultation.' as const;

export const STUDIO_QUOTE_BODY =
  `You run it, or we implement with you. Consultation is paid when you book the hour. Pilot and Launch are invoiced after we agree. ${ADAPTER_ROLE}` as const;

export const ADAPTER_EXTRA_MIN = 0 as const;
export const ADAPTER_EXTRA_MAX = 6 as const;
export const ADAPTER_EXTRA_OPTIONS = [0, 1, 2, 3, 4, 5, 6] as const;

export const ADAPTER_CALCULATOR_HELP =
  `Pilot includes ${ADAPTER_INCLUDED_ON_PILOT}. Launch includes up to ${ADAPTER_INCLUDED_ON_LAUNCH}. This count is extras beyond that, at ${ADAPTER.price} each (one tool category). ${ADAPTER_CARE_HELP} Additional work is scoped before invoicing.` as const;

export const CARE_ADAPTER_CALCULATOR_HELP =
  `Add ${ADAPTER.name} lines at ${ADAPTER.price} each. One tool category. Not included in ${CARE.price}.` as const;

export { DOMAIN_ADD_ON_LABEL };

/** Calculator checkbox. Book page uses the same line item. */
export const CALCULATOR_DOMAIN_ADD_ON = DOMAIN_ADD_ON_LINE_ITEM;

export function adapterExtraCount(count: number | undefined): number {
  if (count === undefined) return ADAPTER_EXTRA_MIN;
  if (!Number.isInteger(count) || count < ADAPTER_EXTRA_MIN || count > ADAPTER_EXTRA_MAX) {
    return ADAPTER_EXTRA_MIN;
  }
  return count;
}

export function adapterExtraLabel(count: number): string {
  const extras = adapterExtraCount(count);
  if (extras === 0) return 'None';
  const price = formatUsdFromCents(ADAPTER_CENTS * extras);
  const unit = extras === 1 ? 'extra' : 'extras';
  return `${extras} ${unit} · ${price}`;
}

export type QuoteKind = 'studio' | 'self-host' | 'intro';

export interface QuoteLine {
  readonly id: string;
  readonly title: string;
  readonly price: string;
  readonly detail: string;
  readonly highlighted: boolean;
}

export interface Quote {
  readonly kind: QuoteKind;
  readonly heading: string;
  readonly body: string;
  readonly lines: readonly QuoteLine[];
  readonly stopQuoting: boolean;
  readonly productHandoffUrl?: string;
}

export interface QuoteAnswers {
  readonly hoster: Hoster;
  readonly outcome: Outcome;
  readonly places: Places;
  /** Count of Consultation units at $300. Default 1. */
  readonly consultationHours?: number;
  /**
   * Extra domain at list price. Default off. Pilot and Launch include setup on one domain.
   * SKU id stays stage-b.
   */
  readonly stageB?: boolean;
  /** Adapter units beyond the included count (Pilot 1, Launch 3). Default 0. */
  readonly adapterExtras?: number;
}

export function consultationQuoteDetail(hours: number): string {
  const count = consultationHourCount(hours);
  if (count === 1) return CONSULTATION_QUOTE_DETAIL;
  const price = formatUsdFromCents(consultationDueCents(count));
  return CONSULTATION_QUOTE_DETAIL.replace(
    'Pay $300 per hour when you book the slot',
    `Pay ${price} when you book the hours`,
  );
}

function stageBLines(answers: QuoteAnswers): readonly QuoteLine[] {
  // Consultation does not charge a Domain add-on on the first domain.
  if (answers.outcome === 'care' || answers.outcome === 'consultation') return [];
  const included = answers.outcome === 'plan' || answers.outcome === 'launch';
  if (!included) return [];
  const lines: QuoteLine[] = [
    {
      id: 'stage-b',
      title: 'Setup on one domain',
      price: 'Included',
      detail: SETUP_ON_ONE_DOMAIN,
      highlighted: false,
    },
  ];
  if (answers.stageB === true) {
    lines.push({
      id: 'stage-b-list',
      title: 'Each extra root domain',
      price: STAGE_B_PRICE,
      detail: EXTRA_DOMAIN_LINE,
      highlighted: true,
    });
  }
  return lines;
}

function adapterLines(answers: QuoteAnswers): readonly QuoteLine[] {
  if (answers.outcome === 'consultation') return [];
  const extras = adapterExtraCount(answers.adapterExtras);
  if (answers.outcome === 'care') {
    if (extras === 0) return [];
    return [
      {
        id: 'adapter-extra',
        title: extras === 1 ? ADAPTER.name : `${ADAPTER.name} (${extras})`,
        price: formatUsdFromCents(ADAPTER_CENTS * extras),
        detail: `${ADAPTER_CARE_HELP} One tool category per unit.`,
        highlighted: true,
      },
    ];
  }
  const category = `One tool category: ${ADAPTER_CATEGORIES}.`;
  const onPilot = answers.outcome === 'plan';
  const lines: QuoteLine[] = [
    {
      id: 'adapter-included',
      title: ADAPTER_CALC_LABEL,
      price: 'Included',
      detail: onPilot
        ? `Pilot includes ${ADAPTER_INCLUDED_ON_PILOT} Adapter. ${category}`
        : `Launch includes up to ${ADAPTER_INCLUDED_ON_LAUNCH} Adapters. ${category}`,
      highlighted: false,
    },
  ];
  if (extras > 0) {
    lines.push({
      id: 'adapter-extra',
      title: extras === 1 ? 'Adapter (extra)' : `Adapter (extra) (${extras})`,
      price: formatUsdFromCents(ADAPTER_CENTS * extras),
      detail: onPilot
        ? `2nd and later Adapters are ${ADAPTER.price} each. One tool category per unit.`
        : `5th and later Adapters are ${ADAPTER.price} each. One tool category per unit.`,
      highlighted: true,
    });
  }
  return lines;
}

function studioLines(answers: QuoteAnswers): readonly QuoteLine[] {
  const hours = consultationHourCount(answers.consultationHours ?? DEFAULT_CONSULTATION_HOURS);
  const offers: QuoteLine[] = [
    {
      id: CONSULTATION.id,
      title: CONSULTATION.name,
      price: formatUsdFromCents(consultationDueCents(hours)),
      detail: consultationQuoteDetail(hours),
      highlighted: answers.outcome === 'consultation',
    },
    {
      id: PILOT.id,
      title: PILOT.name,
      price: PILOT.price,
      detail: PROOF_QUOTE_DETAIL,
      highlighted: answers.outcome === 'plan',
    },
    {
      id: LAUNCH.id,
      title: LAUNCH.name,
      price: LAUNCH.price,
      detail: LAUNCH_QUOTE_DETAIL,
      highlighted: answers.outcome === 'launch',
    },
    {
      id: CARE.id,
      title: CARE.name,
      price: CARE.price,
      detail: CARE_QUOTE_DETAIL,
      highlighted: answers.outcome === 'care',
    },
  ];
  return [
    ...offers.filter((line) => line.highlighted),
    ...adapterLines(answers),
    ...stageBLines(answers),
  ];
}

export function buildQuote(answers: QuoteAnswers): Quote {
  if (answers.hoster === 'self-host') {
    return {
      kind: 'self-host',
      heading: SELF_HOST_HANDOFF,
      body: '',
      lines: [],
      stopQuoting: true,
      productHandoffUrl: PRODUCT_SITE_URL,
    };
  }

  if (answers.places === 'many') {
    return {
      kind: 'intro',
      heading: INTRO_HEADING,
      body: INTRO_BODY,
      lines: [],
      stopQuoting: true,
    };
  }

  return {
    kind: 'studio',
    heading:
      answers.outcome === 'consultation'
        ? CONSULTATION.name
        : answers.outcome === 'plan'
          ? PILOT.name
          : answers.outcome === 'launch'
            ? LAUNCH.name
            : CARE.name,
    body: STUDIO_QUOTE_BODY,
    lines: studioLines(answers),
    stopQuoting: false,
  };
}
