import { LinkButton } from '@revealui/presentation';
import { CONSULTATION_BOOK_PATH, CONTACT_EMAIL } from '@/lib/site';

export function AboutPage() {
  return (
    <>
      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-primary">About</p>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Work directly with the builder who wrote the runtime.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            RevealUI Studio is run directly by Joshua Vaughn, the founder and builder of RevealUI.
            When you book a Consultation, Pilot, or Launch, you work with the person designing the
            architecture, wiring the Adapters, and writing your runbook.
          </p>
        </div>
      </section>

      <section className="bg-muted py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Why we build on your domain instead of ours.
          </h2>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            Most AI consulting leaves you with a fragile prototype or a monthly bill for someone
            else's hosted platform. RevealUI Studio takes the opposite approach. We set up one
            concrete workflow on an open, self-hosted runtime that lives on your domain and your
            accounts. You can inspect the source code, read the action log, approve sensitive
            actions before they fire, and run the system yourself once we hand it over.
          </p>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            One runtime, two clear ways to adopt it.
          </h2>
          <dl className="mt-8 space-y-6">
            <div>
              <dt className="text-base font-semibold text-foreground">
                <a
                  href="https://revealui.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  RevealUI (revealui.com)
                </a>
              </dt>
              <dd className="mt-2 text-base leading-7 text-muted-foreground">
                The open, self-hosted AI agent runtime and software licenses for teams that prefer
                to install and operate it themselves.
              </dd>
            </div>
            <div>
              <dt className="text-base font-semibold text-foreground">
                RevealUI Studio (revealuistudio.com)
              </dt>
              <dd className="mt-2 text-base leading-7 text-muted-foreground">
                Scoped, fixed-price implementation for founders and teams that want the runtime
                wired cleanly into their existing tools without building the setup from scratch.
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="bg-muted py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Working principles
          </h2>
          <ul className="mt-8 space-y-4 text-base leading-7 text-muted-foreground">
            <li>
              <strong className="text-foreground">Scope in writing first.</strong> Every
              deliverable, boundary, and payment term is agreed before work begins.
            </li>
            <li>
              <strong className="text-foreground">Inspectable over mysterious.</strong> Every
              supported action leaves a record you can read on your own domain.
            </li>
            <li>
              <strong className="text-foreground">Handover over lock-in.</strong> Care is optional
              and month to month. You keep the domain, the code, the runbook, and the data.
            </li>
          </ul>
        </div>
      </section>

      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Ready to talk through one concrete workflow?
          </h2>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <LinkButton href={CONSULTATION_BOOK_PATH}>Book a Consultation</LinkButton>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-sm font-semibold text-foreground hover:underline"
            >
              Email {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
