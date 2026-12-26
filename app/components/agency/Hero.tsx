import { LinkButton, ReceiptCard } from '@revealui/presentation';
import {
  RECEIPT_HERO_CAPTION,
  RECEIPT_HERO_INTEGRITY,
  RECEIPT_HERO_INTEGRITY_NOTE,
  RECEIPT_HERO_LINES,
  RECEIPT_HERO_TITLE,
} from '@/content/receipt';
import { DOMAIN_ADD_ON_LABEL } from '@/lib/domain-pack';
import { ADAPTER, CARE, CONSULTATION, LAUNCH, PILOT, STAGE_B_PRICE } from '@/lib/engagements';
import { HOME_DOCUMENT_TITLE, HOME_META_DESCRIPTION } from '@/lib/home-document';
import { CONSULTATION_BOOK_PATH, CONTACT_EMAIL } from '@/lib/site';

export { HOME_DOCUMENT_TITLE, HOME_META_DESCRIPTION };

/** Visible H1. Locked by Joshua, 2026-12-26 (t25s2). */
export const HERO_HEADLINE = 'We build where your AI agents run, and hand you the keys.' as const;

/** Visible benefit line under the H1. Care is named as optional, not included. */
export const HERO_BENEFIT_LINE =
  'Set up for you. You own and run it, with Care available if you want ongoing maintenance.' as const;

/** Visible subline, first paragraph under the H1. Locked wording, 2026-12-07. */
export const HERO_SUBLINE =
  'RevealUI Studio scopes one job with you, builds the agent inside the tools you already use, and hands it over on your own domain with a runbook and a local action log.' as const;

/** Short CTA labels. Locked wording, 2026-12-07. */
export const HERO_PRIMARY_CTA = 'Book a Consultation' as const;
export const HERO_SECONDARY_CTA = 'See how a Pilot works' as const;
export const HERO_SECONDARY_CTA_HREF = '/process' as const;

/** Same text as HERO_SUBLINE. Rendered after the benefit line. */
export const HERO_SHOP_LINE = HERO_SUBLINE;

export const HERO_RESULT =
  'Work directly with Joshua Vaughn, the founder and builder of RevealUI. We agree on scope, deliverables, and maintenance responsibilities in writing before work starts.' as const;

export const HERO_MENU =
  `${CONSULTATION.name} ${CONSULTATION.price}/hr (1 to 8 hours) | ${PILOT.name} ${PILOT.price} (1 domain, 1 Adapter) | ${LAUNCH.name} ${LAUNCH.price} (1 domain, up to 3 Adapters) | ${ADAPTER.name} ${ADAPTER.price} (add-on) | ${CARE.name} ${CARE.price} (optional) | ${DOMAIN_ADD_ON_LABEL} ${STAGE_B_PRICE}.` as const;

export const HERO_PROOF = RECEIPT_HERO_CAPTION.text;

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32 lg:py-40">
        <div className="hero-stagger max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            RevealUI Studio
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {HERO_HEADLINE}
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">{HERO_SHOP_LINE}</p>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">{HERO_BENEFIT_LINE}</p>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">{HERO_RESULT}</p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <LinkButton href={CONSULTATION_BOOK_PATH}>{HERO_PRIMARY_CTA}</LinkButton>
            <LinkButton href={HERO_SECONDARY_CTA_HREF} appearance="outline" variant="neutral">
              {HERO_SECONDARY_CTA}
            </LinkButton>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">{HERO_MENU}</p>
          <p className="mt-4 text-sm text-muted-foreground">
            Consultation is paid when you book. Pilot and Launch are invoiced after we agree on
            scope.{' '}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-semibold text-foreground hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
          </p>

          {/*
            Receipt motif. animate="print" once; presentation keeps
            prefers-reduced-motion static. Demonstration ledger only.
          */}
          <div className="mt-12 w-full max-w-md min-w-0 text-left">
            <ReceiptCard
              title={RECEIPT_HERO_TITLE}
              lines={[...RECEIPT_HERO_LINES]}
              integrity={RECEIPT_HERO_INTEGRITY}
              animate="print"
            />
            <p className="mt-4 text-sm text-muted-foreground">{HERO_PROOF}</p>
            <p className="mt-2 text-sm text-muted-foreground">{RECEIPT_HERO_INTEGRITY_NOTE}</p>
            <p className="mt-4 text-sm text-muted-foreground">
              <a
                href={RECEIPT_HERO_CAPTION.link.href}
                className="font-semibold text-foreground underline-offset-4 hover:underline"
              >
                {RECEIPT_HERO_CAPTION.link.label}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
