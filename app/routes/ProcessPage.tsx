import { LinkButton } from '@revealui/presentation';
import { AI_AGENT_SETUP_EYEBROW_CLASS, AI_AGENT_SETUP_LABEL } from '@/content/ai-agent-setup';
import { GUARDRAIL_BODY, GUARDRAIL_HEADING } from '@/content/guardrail';
import {
  ADAPTER,
  ADAPTER_ROLE,
  CARE,
  CONSULTATION,
  CONSULTATION_DELIVERABLE,
  LAUNCH,
  PILOT,
} from '@/lib/engagements';
import { CONSULTATION_BOOK_PATH, CONTACT_EMAIL, INTRO_CALL_URL, STUDIO_CITY } from '@/lib/site';

export function ProcessPage() {
  return (
    <>
      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Know what happens before the work starts.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            We agree on the problem, the deliverable, and the payment terms before starting. Here is
            what you bring and what each engagement leaves you with. Consultation is paid when
            booking; Pilot and Launch are invoiced after scope is agreed. {ADAPTER_ROLE}
          </p>
          <p className="mt-4 text-base text-muted-foreground">
            This page is how each offer actually runs: what you send, what you get back, roughly how
            long it takes, and what happens next. Product licenses live on revealui.com, not here.
          </p>
          <p className="mt-4 text-base text-muted-foreground">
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

      <section className="bg-muted py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-6 space-y-16">
          <p className={AI_AGENT_SETUP_EYEBROW_CLASS} data-slot="path-eyebrow">
            {AI_AGENT_SETUP_LABEL}
          </p>
          <article id={CONSULTATION.id}>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              {CONSULTATION.tagline}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {CONSULTATION.name}. {CONSULTATION.price}.
            </h2>
            <p className="mt-4 text-base text-muted-foreground">{CONSULTATION.description}</p>
            <div className="mt-8 space-y-6 text-base leading-7 text-foreground">
              <div>
                <h3 className="text-lg font-semibold text-foreground">What you send</h3>
                <p className="mt-2 text-muted-foreground">
                  The system you want to look at, and the question you want answered. That can be
                  product, runtime, receipts, a stuck live flow, or launch prep. A link is usually
                  enough. I only need account access if we cannot see the problem without it.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">What you get</h3>
                <p className="mt-2 text-muted-foreground">
                  {CONSULTATION_DELIVERABLE} Implementation and ongoing support are separate
                  engagements.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">How long</h3>
                <p className="mt-2 text-muted-foreground">
                  A single session. Remote, or in person in {STUDIO_CITY}. Pay {CONSULTATION.price}{' '}
                  per hour when you book the slot. No holdback.
                </p>
                <p className="mt-4">
                  <a
                    href={CONSULTATION_BOOK_PATH}
                    className="font-semibold text-foreground hover:underline"
                  >
                    Book a Consultation
                  </a>
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">What happens next</h3>
                <p className="mt-2 text-muted-foreground">
                  The session ends. If you want {PILOT.name} or {LAUNCH.name}, that is a separate
                  offer and a new invoice.
                </p>
              </div>
            </div>
          </article>

          <article id={PILOT.id}>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              {PILOT.tagline}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {PILOT.name}. {PILOT.price}.
            </h2>
            <p className="mt-4 text-base text-muted-foreground">{PILOT.description}</p>
            <div className="mt-8 space-y-6 text-base leading-7 text-foreground">
              <div>
                <h3 className="text-lg font-semibold text-foreground">What you send</h3>
                <p className="mt-2 text-muted-foreground">
                  Your domain, your hosting provider project, your AI model provider key, and how
                  the work happens today.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">What you get</h3>
                <p className="mt-2 text-muted-foreground">
                  RevealUI set up on one domain, with 1 Adapter. Pilot and Launch each include setup
                  on one domain. Each extra domain is $297. Your hosting provider, your AI model
                  provider key. Not hosted chatbot SaaS. Product licenses live on revealui.com.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">How long</h3>
                <p className="mt-2 text-muted-foreground">
                  We agree when the site lands on the intro. I start after the invoice. Duration is
                  that window, not a standing retainer.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">What happens next</h3>
                <p className="mt-2 text-muted-foreground">
                  {PILOT.payment} {LAUNCH.name} is a separate offer.
                </p>
              </div>
            </div>
          </article>

          <article id={LAUNCH.id}>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              {LAUNCH.tagline}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {LAUNCH.name}. {LAUNCH.price}.
            </h2>
            <p className="mt-4 text-base text-muted-foreground">{LAUNCH.description}</p>
            <div className="mt-8 space-y-6 text-base leading-7 text-foreground">
              <div>
                <h3 className="text-lg font-semibold text-foreground">What you send</h3>
                <p className="mt-2 text-muted-foreground">
                  Access to the accounts the work will live on. We lock the scope on the intro call:
                  one live flow on your accounts. Architecture work (schema, primitives, review)
                  happens inside this offer.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">What you get</h3>
                <p className="mt-2 text-muted-foreground">
                  Up to 3 Adapters, set up on one domain. Each extra domain is $297. You keep the
                  code, accounts, and data. Work outside the agreed flow is scoped separately.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">How long</h3>
                <p className="mt-2 text-muted-foreground">
                  Scope is locked on the intro. This is not a multi-month platform. I start after
                  the first half of the invoice. Calendar time is the scoped piece, not an open
                  retainer.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">What happens next</h3>
                <p className="mt-2 text-muted-foreground">{LAUNCH.payment}</p>
              </div>
            </div>
          </article>

          <article id={CARE.id}>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              {CARE.tagline}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              {CARE.name}. {CARE.price}.
            </h2>
            <p className="mt-4 text-base text-muted-foreground">{CARE.description}</p>
            <div className="mt-8 space-y-6 text-base leading-7 text-foreground">
              <div>
                <h3 className="text-lg font-semibold text-foreground">What you send</h3>
                <p className="mt-2 text-muted-foreground">
                  The site from {PILOT.name} or {LAUNCH.name}, and what you want watched each month.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">What you get</h3>
                <p className="mt-2 text-muted-foreground">
                  Optional monthly support. You can export and leave. {ADAPTER.name} lines can be
                  added at {ADAPTER.price}. One tool category.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">How long</h3>
                <p className="mt-2 text-muted-foreground">
                  Month to month at {CARE.price}. Not required after {PILOT.name} or {LAUNCH.name}.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">What happens next</h3>
                <p className="mt-2 text-muted-foreground">
                  Stop when you want. The site stays yours.
                </p>
              </div>
            </div>
          </article>

          <aside id={ADAPTER.id} className="border-t border-border pt-16">
            <h3 className="text-lg font-semibold text-foreground">
              {ADAPTER.name}. {ADAPTER.price}.
            </h3>
            <p className="mt-2 text-base leading-7 text-muted-foreground">{ADAPTER.description}</p>
            <p className="mt-4 text-base leading-7 text-muted-foreground">{ADAPTER_ROLE}</p>
          </aside>

          <aside id="guardrail-agent" className="border-t border-border pt-16">
            <h3 className="text-lg font-semibold text-foreground">{GUARDRAIL_HEADING}</h3>
            <p className="mt-2 text-base leading-7 text-muted-foreground">{GUARDRAIL_BODY}</p>
          </aside>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Book a 30-minute intro
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            Google Calendar plus Google Meet, or sit down. No account. No payment to book. If we are
            not the right fit, I will say so on the call.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <LinkButton href={INTRO_CALL_URL} external>
              Book a 30-minute intro
            </LinkButton>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-sm font-semibold text-foreground hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
