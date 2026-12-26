import {
  Button,
  IconClose,
  IconMenu,
  LinkButton,
  RevealUIWordmark,
  useClickOutside,
  useEscapeKey,
  useScrollLock,
} from '@revealui/presentation';
import { Link, useLocation } from '@revealui/router';
import { useEffect, useRef, useState } from 'react';
import { publishedCases } from '@/data/cases';
import { publishedPress } from '@/data/press';
import { BLOG_NAV_LABEL, DOCS_NAV_LABEL } from '@/lib/blog-copy';
import { CONSULTATION_BOOK_PATH, DOCS_URL } from '@/lib/site';

const navLinks = [
  { href: '/#calculator', label: 'Quote', external: false },
  { href: '/services', label: 'Services', external: false },
  { href: '/process', label: 'Process', external: false },
  { href: '/blog', label: BLOG_NAV_LABEL, external: false },
  { href: DOCS_URL, label: DOCS_NAV_LABEL, external: true },
  { href: '/about', label: 'About', external: false },
  { href: '/contact', label: 'Contact', external: false },
] as const;

function NavAnchor({
  href,
  label,
  external,
  onClick,
  className,
}: {
  href: string;
  label: string;
  external: boolean;
  onClick?: () => void;
  className: string;
}) {
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        className={className}
      >
        {label}
      </a>
    );
  }
  return (
    <Link to={href} onClick={onClick} className={className}>
      {label}
    </Link>
  );
}

export function NavBar() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);
  const { pathname } = useLocation();

  // Mobile-menu closers, matching the marketing NavBar: lock body scroll while
  // open, close on Escape, and close on a pointer-down outside the panel. We
  // pass both the panel and the toggle to useClickOutside so tapping the
  // hamburger to close doesn't double-fire. A visual `fixed` backdrop is
  // intentionally avoided — the sticky header's backdrop-blur creates a
  // containing block that would clip it.
  useScrollLock(open);
  useEscapeKey(close, open);
  useClickOutside([menuRef, toggleRef], close, open);

  // Close after a client-side navigation (also covers browser back/forward,
  // where a link's own onClick never fires).
  // `pathname` is the trigger, not a value the body reads. The rule's autofix
  // would drop it and leave the mobile menu open across navigations.
  // biome-ignore lint/correctness/useExhaustiveDependencies: pathname is the navigation trigger
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          to="/"
          onClick={close}
          aria-label="RevealUI Studio home"
          className="flex items-center text-foreground"
        >
          <RevealUIWordmark className="text-xl" />
        </Link>

        {/* Desktop links (md+) */}
        <div className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
          {navLinks.map(({ href, label, external }) => (
            <NavAnchor
              key={href}
              href={href}
              label={label}
              external={external}
              className="hover:text-foreground transition-colors"
            />
          ))}
          {publishedCases.length > 0 && (
            <Link to="/cases" className="hover:text-foreground transition-colors">
              Engagements
            </Link>
          )}
          {publishedPress.length > 0 && (
            <Link to="/press" className="hover:text-foreground transition-colors">
              Press
            </Link>
          )}
        </div>

        <div className="flex items-center gap-3">
          {/* Desktop CTA (md+) */}
          <div className="hidden md:block">
            <LinkButton href={CONSULTATION_BOOK_PATH}>Book a Consultation</LinkButton>
          </div>

          {/* Hamburger (<md). 44x44 tap target via presentation size=icon. */}
          <Button
            ref={toggleRef}
            type="button"
            appearance="ghost"
            variant="neutral"
            size="icon"
            className="-mr-1 text-muted-foreground md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? (
              <IconClose size="md" strokeWidth={2} />
            ) : (
              <IconMenu size="md" strokeWidth={2} />
            )}
          </Button>
        </div>
      </nav>

      {/* Mobile menu (<md) */}
      {open && (
        <div
          id="mobile-nav"
          ref={menuRef}
          className="border-t border-border bg-card px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map(({ href, label, external }) => (
              <NavAnchor
                key={href}
                href={href}
                label={label}
                external={external}
                onClick={close}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
              />
            ))}
            {publishedCases.length > 0 && (
              <Link
                to="/cases"
                onClick={close}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
              >
                Engagements
              </Link>
            )}
            {publishedPress.length > 0 && (
              <Link
                to="/press"
                onClick={close}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
              >
                Press
              </Link>
            )}
          </div>
          <div className="mt-4 border-t border-border pt-4">
            <LinkButton href={CONSULTATION_BOOK_PATH} onClick={close} className="w-full">
              Book a Consultation
            </LinkButton>
          </div>
        </div>
      )}
    </header>
  );
}
