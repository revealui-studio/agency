import { IconCheck, LinkButton } from '@revealui/presentation';
import { ADAPTER, CARE, CONSULTATION, LAUNCH, PILOT, STAGE_B_PRICE } from '@/lib/engagements';
import { CONSULTATION_BOOK_PATH } from '@/lib/site';

/** Homepage offers block. 2027 rewrite, 2026-12-26. Three separate offers, no funnel. */
export const OFFERS_HEADING = 'Three ways to work with the Studio' as const;

export const OFFERS_INTRO =
  'Consultation, Pilot, and Launch are three separate offers with published prices and clear deliverables. Pick the one that fits where you are today. Consultation is paid when you book. Pilot and Launch are invoiced after we agree on scope in writing. Pilot and Launch each include setup on one domain. Each extra root domain is $297 (Owner Edition, Pilot, and Launch).' as const;

interface OfferCard {
  readonly id: string;
  readonly name: string;
  readonly tagline: string;
  readonly price: string;
  readonly summary: string;
  readonly includes: readonly string[];
  readonly notIncluded: string;
  readonly payment: string;
  readonly cta: { readonly label: string; readonly href: string };
}

export const OFFER_CARDS: readonly OfferCard[] = [
  {
    id: CONSULTATION.id,
    name: CONSULTATION.name,
    tagline: 'Scope and architecture',
    price: `${CONSULTATION.price}/hr`,
    summary:
      'A paid session of 1 to 8 hours, on a video call, to scope your work, review an existing setup, or untangle a stuck workflow.',
    includes: [
      'Live working session with Joshua Vaughn (1 to 8 hours)',
      'Scoped follow-up emails (Pending, Resolved, and Cancelled statuses) and an Action Asset Bundle, all within booked hours',
      'Honest assessment of whether you need a Pilot, Launch, or a simpler fix',
    ],
    notIncluded: 'Implementation work or ongoing maintenance',
    payment: 'Paid when you book your slot',
    cta: { label: 'Book a Consultation', href: CONSULTATION_BOOK_PATH },
  },
  {
    id: PILOT.id,
    name: PILOT.name,
    tagline: 'Prove one workflow on your domain',
    price: PILOT.price,
    summary:
      'RevealUI set up on one domain with 1 Adapter so your team can run one real job in production with a runbook and a local action log.',
    includes: [
      'Self-hosted RevealUI setup on one domain you own',
      '1 Adapter wired to one tool category (such as calendar, phone or SMS, shopping cart, or field-service CRM)',
      'Human approval gates for sensitive actions, a written runbook, and a local action log',
      '100% of the Pilot price credits toward Launch within 45 days',
    ],
    notIncluded:
      'Product license (add RevealUI Owner Edition at checkout if needed) or ongoing monthly support',
    payment: 'Fixed invoice after scope is agreed',
    cta: { label: 'See how Pilot runs', href: '/process#pilot' },
  },
  {
    id: LAUNCH.id,
    name: LAUNCH.name,
    tagline: 'Full operational flow on your domain',
    price: LAUNCH.price,
    summary:
      'One complete business flow wired across up to 4 Adapters on your own domain, including architecture review and RevealUI Owner Edition.',
    includes: [
      'Architecture work (schema, primitives, permissions, and review) inside the engagement',
      'Up to 4 Adapters wired to your existing tool categories on one domain',
      'RevealUI Owner Edition included for your domain, with the first year of updates and support',
      'Complete handover: code, accounts, data, runbook, and local action log',
    ],
    notIncluded: 'Work outside the agreed flow (scoped separately) or ongoing monthly Care',
    payment: 'Half to start, half on delivery',
    cta: { label: 'See how Launch runs', href: '/process#launch-package' },
  },
];

export const OFFER_ADDONS = [
  {
    id: ADAPTER.id,
    label: `${ADAPTER.name} (${ADAPTER.price})`,
    text: 'Connects one tool category to your runtime. Added inside Pilot, Launch, or Care; never sold alone.',
  },
  {
    id: 'domain-add-on',
    label: `Domain add-on (${STAGE_B_PRICE})`,
    text: 'Pilot and Launch each include setup on one domain. Each extra root domain is $297 (Owner Edition, Pilot, and Launch).',
  },
  {
    id: CARE.id,
    label: `${CARE.name} (${CARE.price}, optional)`,
    text: 'Month-to-month monitoring, incident help, and priority business-hours support after Pilot or Launch. Includes Owner Edition updates and support. Cancel whenever you want and keep everything you own.',
  },
] as const;

export function ServiceTeasers() {
  return (
    <section id="offers" className="bg-muted py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {OFFERS_HEADING}
          </h2>
          <p className="mt-4 text-base text-muted-foreground">{OFFERS_INTRO}</p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {OFFER_CARDS.map((offer) => (
            <article
              key={offer.id}
              id={offer.id}
              className="flex flex-col rounded-2xl border border-border bg-card p-8 shadow-sm"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                {offer.tagline}
              </p>
              <h3 className="mt-2 text-xl font-bold text-foreground">{offer.name}</h3>
              <p className="mt-1 text-2xl font-semibold tracking-tight text-foreground">
                {offer.price}
              </p>
              <p className="mt-3 text-sm text-muted-foreground">{offer.summary}</p>
              <p className="mt-6 text-sm font-semibold text-foreground">Includes</p>
              <ul className="mt-2 flex-1 space-y-2 text-sm text-card-foreground">
                {offer.includes.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2">
                    <IconCheck className="mt-0.5 flex-shrink-0 text-primary" size="sm" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 space-y-2 text-sm text-muted-foreground">
                <p>
                  <span className="font-semibold text-foreground">Not included. </span>
                  {offer.notIncluded}.
                </p>
                <p>
                  <span className="font-semibold text-foreground">Payment. </span>
                  {offer.payment}
                </p>
              </div>
              <div className="mt-8 border-t border-border pt-6">
                <LinkButton
                  href={offer.cta.href}
                  appearance={offer.id === CONSULTATION.id ? undefined : 'outline'}
                  variant={offer.id === CONSULTATION.id ? undefined : 'neutral'}
                  className="w-full justify-center"
                >
                  {offer.cta.label}
                </LinkButton>
              </div>
            </article>
          ))}
        </div>
        <dl className="mt-10 grid grid-cols-1 gap-6 rounded-2xl border border-border bg-card p-8 sm:grid-cols-3">
          {OFFER_ADDONS.map((addon) => (
            <div key={addon.id} id={`addon-${addon.id}`}>
              <dt className="text-sm font-semibold text-foreground">{addon.label}</dt>
              <dd className="mt-2 text-sm text-muted-foreground">{addon.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
