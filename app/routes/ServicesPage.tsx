import { Link } from '@revealui/router';
import { ServiceTeasers } from '@/components/agency/ServiceTeasers';
import { AI_AGENT_SETUP_EYEBROW_CLASS, AI_AGENT_SETUP_LABEL } from '@/content/ai-agent-setup';
import {
  ADDONS_LINE,
  CARE,
  CONSULTATION,
  LAUNCH,
  PILOT,
  SETUP_ON_ONE_DOMAIN,
} from '@/lib/engagements';
import { CONSULTATION_BOOK_PATH, CONTACT_EMAIL, INTRO_CALL_URL } from '@/lib/site';

/** Lead sentence under the H1. Locked wording, 2026-12-07. */
export const SERVICES_LEAD =
  'Three paid offers for businesses hiring an AI consultant, and for teams whose own agents need an owner. You run it, or the Studio ships it with you. Book a Consultation, or see how a Pilot works.' as const;

export function ServicesPage() {
  return (
    <>
      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <p className={`${AI_AGENT_SETUP_EYEBROW_CLASS} mb-3`} data-slot="offers-eyebrow">
            {AI_AGENT_SETUP_LABEL}
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Offers</h1>
          <p className="mt-6 text-lg text-muted-foreground">{SERVICES_LEAD}</p>
          <p className="mt-4 text-base text-muted-foreground">
            {CONSULTATION.name}, {CONSULTATION.price}/hr. {CONSULTATION.description} {PILOT.name},{' '}
            {PILOT.price}. {PILOT.description} {LAUNCH.name}, {LAUNCH.price}. {LAUNCH.description}{' '}
            {CARE.name}, {CARE.price}. {CARE.description} Add-ons: {ADDONS_LINE}{' '}
            {SETUP_ON_ONE_DOMAIN}{' '}
            <Link to="/process" className="font-semibold text-foreground hover:underline">
              How each offer runs
            </Link>
            .
          </p>
          <p className="mt-4 text-base text-muted-foreground">
            <a
              href={CONSULTATION_BOOK_PATH}
              className="font-semibold text-foreground hover:underline"
            >
              Book a Consultation
            </a>
            {' · '}
            <a
              href={INTRO_CALL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-foreground hover:underline"
            >
              Book a 30-minute intro
            </a>
            {' · '}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-semibold text-foreground hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      </section>
      <ServiceTeasers />
      <section className="bg-muted py-16">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="text-sm text-muted-foreground">
            Not sure which offer?{' '}
            <Link to="/contact" className="font-semibold text-foreground hover:underline">
              Send a note
            </Link>{' '}
            or book the intro. If I am not the right fit, I will say so.
          </p>
        </div>
      </section>
    </>
  );
}
