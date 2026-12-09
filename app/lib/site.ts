/**
 * Canonical external contact points for revealuistudio.com.
 *
 * Single source of truth. Do not inline these as string literals in
 * components. The intro is Google Calendar + Meet only.
 */

/** Paid Consultation booking on this site. Not the 30-minute intro. */
export const CONSULTATION_BOOK_PATH = '/consultation/book' as const;
export const CONSULTATION_BOOK_SUCCESS_PATH = '/consultation/book/success' as const;
export const CONSULTATION_BOOK_CANCEL_PATH = '/consultation/book/cancel' as const;

/** Paid Consultation book, success, and cancel. Marketing intro chrome stays off these routes. */
export function isConsultationBookPath(pathname: string): boolean {
  return pathname === CONSULTATION_BOOK_PATH || pathname.startsWith(`${CONSULTATION_BOOK_PATH}/`);
}

/** Studio inbox — contact-form relay target + the direct-email / mailto fallback. */
export const CONTACT_EMAIL = 'founder@revealui.com';

/** Product docs. Nav label is Docs. */
export const DOCS_URL = 'https://docs.revealui.com';

/** Open-source product site. Self-host visitors start free here. */
export const PRODUCT_SITE_URL = 'https://revealui.com';

/** Legal entity. Use only in the footer legal line and legal pages. */
export const STUDIO_LEGAL_NAME = 'REVEALUI STUDIO L.L.C.';

export const STUDIO_CITY = 'Maryville';
export const STUDIO_REGION = 'Tennessee';

/**
 * Public broadcast list (essays / free subscribe).
 * Set 2026-08-11. Safe for footer "read the thesis" links.
 */
export const SUBSTACK_URL = 'https://substack.com/@revealuistudio';
