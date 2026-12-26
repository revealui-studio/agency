import { Link } from '@revealui/router';
import { PROOF_GAP_OFFER_NAME, PROOF_GAP_PATH } from '@/content/proof-gap';
import { DOCS_NAV_LABEL } from '@/lib/blog-copy';
import { CONTACT_EMAIL, DOCS_URL, PRODUCT_SITE_URL, STUDIO_LEGAL_NAME } from '@/lib/site';

/** One-sentence brand boundary. Software-only buyers go to revealui.com. */
export const FOOTER_BRAND_SUMMARY =
  'RevealUI Studio sets up self-hosted AI agents on your own domain, with a runbook and a local action log.' as const;

export const FOOTER_SOFTWARE_LINE = 'Software licenses live on' as const;

const footerLinks = [
  { href: '/services', label: 'Services' },
  { href: '/process', label: 'Process' },
  { href: PROOF_GAP_PATH, label: PROOF_GAP_OFFER_NAME },
  { href: '/blog', label: 'Blog' },
] as const;

const legalLinks = [
  { href: '/privacy', label: 'Privacy' },
  { href: '/cookies', label: 'Cookies' },
  { href: '/terms', label: 'Terms' },
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-muted">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-16 sm:gap-16 sm:py-20">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex max-w-md flex-col gap-6">
            <p className="text-sm text-muted-foreground">
              {FOOTER_BRAND_SUMMARY} {FOOTER_SOFTWARE_LINE}{' '}
              <a
                href={PRODUCT_SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-foreground hover:underline"
              >
                revealui.com
              </a>
              .
            </p>
            <nav aria-label="Footer">
              <ul className="flex flex-col gap-4 text-sm text-muted-foreground sm:flex-row sm:flex-wrap sm:gap-x-10 sm:gap-y-4">
                {footerLinks.map(({ href, label }) => (
                  <li key={href}>
                    <Link to={href} className="hover:text-foreground transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
                <li>
                  <a
                    href={DOCS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-foreground transition-colors"
                  >
                    {DOCS_NAV_LABEL}
                  </a>
                </li>
                <li>
                  <a
                    href={PRODUCT_SITE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-foreground transition-colors"
                  >
                    RevealUI Software
                  </a>
                </li>
                {legalLinks.map(({ href, label }) => (
                  <li key={href}>
                    <Link to={href} className="hover:text-foreground transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <p className="text-sm text-muted-foreground">
            <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-foreground transition-colors">
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
        <p className="text-xs text-muted-foreground">
          © {year} {STUDIO_LEGAL_NAME}
        </p>
      </div>
    </footer>
  );
}
