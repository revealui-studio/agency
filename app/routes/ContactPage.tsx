import { Link } from '@revealui/router';
import { ContactForm } from '@/components/agency/ContactForm';
import { CONSULTATION_BOOK_PATH, CONTACT_EMAIL } from '@/lib/site';

export function ContactPage() {
  return (
    <section className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-6">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-primary">Contact</p>
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Direct to the founder.
        </h1>
        <p className="mt-6 text-lg text-muted-foreground">
          Send a short note about the workflow you want to scope, or book a paid Consultation
          directly if you are ready to walk through your system live. We reply within 1 business
          day.
        </p>
        <p className="mt-4 text-base text-muted-foreground">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-semibold text-foreground hover:underline"
          >
            {CONTACT_EMAIL}
          </a>
        </p>

        <ul className="mt-10 space-y-3 text-base text-muted-foreground">
          <li>
            <span className="font-semibold text-foreground">Ready to scope a workflow live?</span>{' '}
            <Link
              to={CONSULTATION_BOOK_PATH}
              className="font-semibold text-foreground hover:underline"
            >
              Book a Consultation
            </Link>{' '}
            ($300/hr, 1 to 8 hours on a video call).
          </li>
          <li>
            <span className="font-semibold text-foreground">
              Questions about Pilot ($3,997), Launch ($14,500), or Care ($1,997/mo)?
            </span>{' '}
            Use the form below or email{' '}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-semibold text-foreground hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </li>
          <li>
            <span className="font-semibold text-foreground">
              Looking for software licenses or RevealUI Owner Edition ($1,900 one-time, then
              $380/yr)?
            </span>{' '}
            Visit{' '}
            <a
              href="https://revealui.com/contact"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-foreground hover:underline"
            >
              revealui.com/contact
            </a>{' '}
            for product licensing and Owner Edition inquiries.
          </li>
        </ul>

        <div className="mt-16">
          <h2 className="text-xl font-bold text-foreground">Send a note</h2>
          <div className="mt-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
