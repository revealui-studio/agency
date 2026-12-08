/**
 * Home document title, meta description, and social card copy.
 * The visible H1 lives on the hero. Title, meta, and OG wording are the
 * locked Dec 7, 2026 copy (SITE-CHANGES).
 */

export const HOME_DOCUMENT_TITLE =
  'AI Agents for Your Business | AI Consultant | RevealUI Studio' as const;

export const HOME_META_DESCRIPTION =
  'An AI consultant who sets up agents that answer, book and follow up, on a self-hosted AI agent runtime on your domain. Receipts you can check.' as const;

/** og:title for the home page. Differs from the document title on purpose. */
export const HOME_OG_TITLE = 'AI agents that answer, book and follow up for your business' as const;

/** og:description and twitter:description for the home page. */
export const HOME_OG_DESCRIPTION =
  'RevealUI Studio sets up one agent on one job on a self-hosted AI agent runtime on your domain. You own it. Agent tool calls and tasks leave receipts you can check.' as const;

/** Stable analytics label for the H1 that is live on the home page. */
export const HOME_H1_VARIANT = 'h1-studio-outcome-20261207' as const;
