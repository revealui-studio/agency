import { AI_AGENT_SETUP_EYEBROW_CLASS, AI_AGENT_SETUP_LABEL } from '@/content/ai-agent-setup';
import { GUARDRAIL_BODY, GUARDRAIL_HEADING } from '@/content/guardrail';
import {
  ADAPTER,
  CARE,
  CONSULTATION,
  CONSULTATION_DELIVERABLE,
  LAUNCH,
  PILOT,
} from '@/lib/engagements';
import { CONSULTATION_BOOK_PATH, CONTACT_EMAIL } from '@/lib/site';

const label = 'text-xs font-semibold uppercase tracking-wider text-primary';
const h2 = 'mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl';
const h3 = 'text-lg font-semibold text-foreground';
const body = 'mt-2 text-muted-foreground';

export function ProcessPage() {
  return (
    <>
      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Know what happens before the work starts.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            We agree on the problem, the deliverable, the approval boundaries, and the payment terms
            in writing before work begins. Below is exactly how each offer runs: what you send, what
            you receive, how timing works, and what happens next.
          </p>
          <p className="mt-4 text-base text-muted-foreground">
            Consultation, Pilot, and Launch are three separate offers. Consultation is paid when you
            book; Pilot and Launch are invoiced after scope is agreed. Software licenses live on{' '}
            <a
              href="https://revealui.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-foreground hover:underline"
            >
              revealui.com
            </a>
            , not here.
          </p>
          <p className="mt-4 text-base text-muted-foreground">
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
            <p className={label}>
              A paid session of 1 to 8 hours, on a video call, to scope your work.
            </p>
            <h2 className={h2}>
              {CONSULTATION.name}. {CONSULTATION.price}/hr.
            </h2>
            <p className="mt-4 text-base text-muted-foreground">
              Bring a workflow, a prototype, an action-log gap, or a launch plan. We work through it
              live on a video call so you leave with clear decisions instead of guesswork.
            </p>
            <div className="mt-8 space-y-6 text-base leading-7 text-foreground">
              <div>
                <h3 className={h3}>What you send</h3>
                <p className={body}>
                  The system or workflow you want to examine and the specific questions you need
                  answered. A link or short walkthrough is usually enough; account access is only
                  needed if we cannot inspect the problem without it.
                </p>
              </div>
              <div>
                <h3 className={h3}>What you get</h3>
                <p className={body}>
                  {CONSULTATION_DELIVERABLE} Implementation and ongoing support are separate
                  engagements.
                </p>
              </div>
              <div>
                <h3 className={h3}>How long</h3>
                <p className={body}>
                  A single working session of 1 to 8 hours on a video call (weekday slots in Eastern
                  Time, 9:00 AM to 5:00 PM). Paid at {CONSULTATION.price} per hour when you book
                  your slot.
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
                <h3 className={h3}>What happens next</h3>
                <p className={body}>
                  The session concludes cleanly. If you decide to move forward with {PILOT.name} or{' '}
                  {LAUNCH.name}, that is a separate offer with its own written scope and invoice.
                </p>
              </div>
            </div>
          </article>

          <article id={PILOT.id}>
            <p className={label}>One governed workflow running on your own domain.</p>
            <h2 className={h2}>
              {PILOT.name}. {PILOT.price}.
            </h2>
            <p className="mt-4 text-base text-muted-foreground">
              RevealUI set up on one domain with 1 Adapter so you can validate one real operational
              job in production with a runbook and a local action log.
            </p>
            <div className="mt-8 space-y-6 text-base leading-7 text-foreground">
              <div>
                <h3 className={h3}>What you send</h3>
                <p className={body}>
                  Your domain, your hosting provider account, your model access (subscription,
                  budget-capped API, or local inference), and a plain description of how the job
                  runs today.
                </p>
              </div>
              <div>
                <h3 className={h3}>What you get</h3>
                <p className={body}>
                  RevealUI set up on one domain with 1 Adapter wired to one tool category, human
                  approval gates for sensitive actions, a written runbook, and a local action log.
                  Pilot and Launch each include setup on one domain. Each extra root domain is $297
                  (Owner Edition, Pilot, and Launch). You keep the accounts, code, and data.
                </p>
              </div>
              <div>
                <h3 className={h3}>How long</h3>
                <p className={body}>
                  We agree on the delivery window in writing before work starts. Work begins after
                  invoice payment. This is a bounded delivery window, not an open-ended retainer.
                </p>
              </div>
              <div>
                <h3 className={h3}>What happens next</h3>
                <p className={body}>
                  You own and run the setup. 100% of the Pilot price credits toward Launch within 45
                  days if you decide to expand. {LAUNCH.name} and {CARE.name} are separate offers.
                </p>
              </div>
            </div>
          </article>

          <article id={LAUNCH.id}>
            <p className={label}>One complete business flow on your own domain.</p>
            <h2 className={h2}>
              {LAUNCH.name}. {LAUNCH.price}.
            </h2>
            <p className="mt-4 text-base text-muted-foreground">
              Up to 4 Adapters wired into one cohesive business flow on your domain, with
              architecture work and RevealUI Owner Edition included.
            </p>
            <div className="mt-8 space-y-6 text-base leading-7 text-foreground">
              <div>
                <h3 className={h3}>What you send</h3>
                <p className={body}>
                  Access to the accounts the workflow will live on and agreement on the written
                  scope for one live business flow. Architecture work (schema, primitives,
                  permissions, and review) happens inside this offer.
                </p>
              </div>
              <div>
                <h3 className={h3}>What you get</h3>
                <p className={body}>
                  Up to 4 Adapters set up on one domain, RevealUI Owner Edition for your domain with
                  the first year of updates and support, a written runbook, and a local action log.
                  Each extra root domain is $297 (Owner Edition, Pilot, and Launch). You keep the
                  code, accounts, and data. Work outside the agreed flow is scoped separately.
                </p>
              </div>
              <div>
                <h3 className={h3}>How long</h3>
                <p className={body}>
                  We lock the scope and delivery window before work starts. This is a focused
                  implementation, not a multi-month platform project. Work begins after the first
                  half of the invoice is paid.
                </p>
              </div>
              <div>
                <h3 className={h3}>What happens next</h3>
                <p className={body}>
                  Half paid to start, half paid on delivery. You own the finished system.{' '}
                  {CARE.name} is optional if you want ongoing maintenance.
                </p>
              </div>
            </div>
          </article>

          <article id={CARE.id}>
            <p className={label}>Optional ongoing maintenance and priority support.</p>
            <h2 className={h2}>
              {CARE.name}. {CARE.price}.
            </h2>
            <p className="mt-4 text-base text-muted-foreground">
              Monitoring, incident help, and priority support during business hours for a system
              delivered through Pilot or Launch. Includes Owner Edition updates and support.
            </p>
            <div className="mt-8 space-y-6 text-base leading-7 text-foreground">
              <div>
                <h3 className={h3}>What you send</h3>
                <p className={body}>
                  The live site from {PILOT.name} or {LAUNCH.name} and the workflows you want
                  monitored each month.
                </p>
              </div>
              <div>
                <h3 className={h3}>What you get</h3>
                <p className={body}>
                  Month-to-month monitoring, incident response, priority business-hours support, and
                  Owner Edition updates. Additional {ADAPTER.name} lines can be added at{' '}
                  {ADAPTER.price} per tool category. You can export and leave at any time.
                </p>
              </div>
              <div>
                <h3 className={h3}>How long</h3>
                <p className={body}>
                  Month to month at {CARE.price}. Never required after {PILOT.name} or {LAUNCH.name}
                  .
                </p>
              </div>
              <div>
                <h3 className={h3}>What happens next</h3>
                <p className={body}>
                  Stop whenever you want. Your domain, code, and data stay yours.
                </p>
              </div>
            </div>
          </article>

          <aside id={ADAPTER.id} className="border-t border-border pt-16">
            <h3 className={h3}>
              {ADAPTER.name}. {ADAPTER.price}.
            </h3>
            <p className="mt-2 text-base leading-7 text-muted-foreground">
              One Adapter connects one tool category to your RevealUI runtime, such as field-service
              CRM, estimating or dispatch, gallery or proofing, shopping cart, phone or SMS,
              calendar, payments or wallets, or labs and fulfillment. Adapters come inside Pilot (1
              included), Launch (up to 4 included), or as a scoped add-on during Pilot, Launch, or
              Care. Adapters are never sold alone.
            </p>
          </aside>

          <aside id="guardrail-agent" className="border-t border-border pt-16">
            <h3 className={h3}>{GUARDRAIL_HEADING}</h3>
            <p className="mt-2 text-base leading-7 text-muted-foreground">{GUARDRAIL_BODY}</p>
          </aside>
        </div>
      </section>
    </>
  );
}
