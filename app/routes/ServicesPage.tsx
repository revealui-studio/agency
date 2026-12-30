import { LinkButton } from '@revealui/presentation';
import { Link } from '@revealui/router';
import { ADAPTER, CARE, CONSULTATION, LAUNCH, PILOT, STAGE_B_PRICE } from '@/lib/engagements';
import { CONSULTATION_BOOK_PATH } from '@/lib/site';

/** Lead sentence under the H1. 2027 rewrite, 2026-12-26. */
export const SERVICES_LEAD =
  'Consultation, Pilot, and Launch are three separate ways to work with RevealUI Studio. Every offer has a written scope, a published price, and a clean handover so you never depend on an agency retainer.' as const;

export const SERVICES_H1 = 'Fixed-price implementation on infrastructure you own.' as const;

export const SERVICES_TABLE = [
  {
    offer: 'Consultation',
    price: `${CONSULTATION.price}/hr (1 to 8 hours)`,
    scope: 'Scope, review, or architecture on a video call',
    includes:
      'Scoped follow-up emails (Pending, Resolved, and Cancelled statuses) and an Action Asset Bundle, all within booked hours',
    payment: 'Paid when booking',
  },
  {
    offer: 'Pilot',
    price: PILOT.price,
    scope: '1 domain, 1 Adapter',
    includes:
      'Self-hosted setup, approval gates, runbook, local action log; 100% credits to Launch within 45 days',
    payment: 'Invoiced after scope agreed',
  },
  {
    offer: 'Launch',
    price: LAUNCH.price,
    scope: '1 domain, up to 4 Adapters',
    includes:
      'Architecture, live operational flow, Owner Edition (first year updates and support), runbook, local action log',
    payment: 'Half to start, half on delivery',
  },
  {
    offer: 'Care (Optional)',
    price: CARE.price,
    scope: 'Ongoing operations support',
    includes:
      'Monitoring, incident help, business-hours priority support, Owner Edition updates and support',
    payment: 'Month to month; cancel anytime',
  },
] as const;

const cell = 'border-b border-border px-4 py-3 align-top text-sm text-muted-foreground';
const head = 'border-b border-border px-4 py-3 text-left text-sm font-semibold text-foreground';

export function ServicesPage() {
  return (
    <>
      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <p
            className="mb-3 text-xs font-semibold uppercase tracking-wider text-primary"
            data-slot="offers-eyebrow"
          >
            Services
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            {SERVICES_H1}
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">{SERVICES_LEAD}</p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <LinkButton href={CONSULTATION_BOOK_PATH}>Book a Consultation</LinkButton>
            <LinkButton href="/process" appearance="outline" variant="neutral">
              See how each offer runs
            </LinkButton>
          </div>
        </div>
      </section>

      <section className="bg-muted py-16 sm:py-24" aria-labelledby="services-comparison">
        <div className="mx-auto max-w-6xl px-6">
          <h2
            id="services-comparison"
            className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Offer comparison
          </h2>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full min-w-[48rem] border-collapse">
              <thead>
                <tr>
                  <th scope="col" className={head}>
                    Offer
                  </th>
                  <th scope="col" className={head}>
                    Price
                  </th>
                  <th scope="col" className={head}>
                    Scope
                  </th>
                  <th scope="col" className={head}>
                    Includes
                  </th>
                  <th scope="col" className={head}>
                    Payment
                  </th>
                </tr>
              </thead>
              <tbody>
                {SERVICES_TABLE.map((row) => (
                  <tr key={row.offer}>
                    <th scope="row" className={`${cell} text-left font-semibold text-foreground`}>
                      {row.offer}
                    </th>
                    <td className={cell}>{row.price}</td>
                    <td className={cell}>{row.scope}</td>
                    <td className={cell}>{row.includes}</td>
                    <td className={cell}>{row.payment}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-24" aria-labelledby="services-addons">
        <div className="mx-auto max-w-3xl px-6">
          <h2
            id="services-addons"
            className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Add-ons and software licenses
          </h2>
          <dl className="mt-8 space-y-6">
            <div>
              <dt className="text-base font-semibold text-foreground">
                {ADAPTER.name} ({ADAPTER.price})
              </dt>
              <dd className="mt-2 text-base text-muted-foreground">
                Connects one additional tool category to your runtime (field-service CRM, estimating
                or dispatch, gallery or proofing, shopping cart, phone or SMS, calendar, payments or
                wallets, or labs and fulfillment). Added inside Pilot, Launch, or Care; never sold
                alone.
              </dd>
            </div>
            <div>
              <dt className="text-base font-semibold text-foreground">
                Domain add-on ({STAGE_B_PRICE})
              </dt>
              <dd className="mt-2 text-base text-muted-foreground">
                Pilot and Launch each include setup on one domain. Each extra root domain is $297
                (Owner Edition, Pilot, and Launch).
              </dd>
            </div>
            <div>
              <dt className="text-base font-semibold text-foreground">
                <a
                  href="https://revealui.com/pricing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Software licenses
                </a>
              </dt>
              <dd className="mt-2 text-base text-muted-foreground">
                Product licenses are separate from Studio services, except where Owner Edition is
                included inside Launch or maintained inside Care. RevealUI Owner Edition is $1,900
                one-time, then $380/yr (covers up to 15 sites on your own domain). For Owner Edition
                inquiries, use{' '}
                <a
                  href="https://revealui.com/contact"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-foreground hover:underline"
                >
                  Contact sales on revealui.com
                </a>
                .
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="bg-muted py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Not sure which offer fits your workflow?
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            Start with a 1-hour Consultation ($300) to walk through your current stack and leave
            with written notes and a clear recommendation, or read the full breakdown on the Process
            page.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <LinkButton href={CONSULTATION_BOOK_PATH}>Book a Consultation</LinkButton>
            <Link to="/process" className="text-sm font-semibold text-foreground hover:underline">
              Read the Process page
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
