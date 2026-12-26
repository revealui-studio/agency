import { LinkButton } from '@revealui/presentation';
import { Link } from '@revealui/router';

export function NotFoundPage() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-background px-6 py-16">
      <div className="text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">404</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-4 max-w-md text-base text-muted-foreground">
          The page you requested is not here or has moved. Return to the home page, review our
          process, or send a note if a link brought you here in error.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <LinkButton href="/">Return home</LinkButton>
          <Link
            to="/process"
            className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors"
          >
            View Process
          </Link>
          <Link
            to="/contact"
            className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors"
          >
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
