/**
 * Copy painted on public/og-card.png.
 *
 * There is no historical OG generator in this repo. Only the static card.
 * These lines are the live hero / catalog strings (Hero.tsx + engagements.ts).
 * Do not invent a second headline. scripts/gen-og-card.mjs rasterizes this
 * fixture plus the transparent Circuit-R (public/favicon.svg). public-copy
 * tests walk this file as utf-8 and also read tEXt chunks from the PNG so a
 * raster swap cannot hide
 * retired identity copy.
 */

import {
  ADAPTER_INCLUDED_ON_LAUNCH,
  ADAPTER_INCLUDED_ON_PILOT,
  CARE,
  CONSULTATION,
  LAUNCH,
  PILOT,
} from '@/lib/engagements';

/**
 * Raster headline on public/og-card.png. Matches the visible homepage H1.
 * Document title and OG title live in app/lib/home-document.ts and index.html.
 */
export const OG_CARD_HEADLINE =
  'AI agents that answer, book and follow up for your business, set up on your own domain.';

/**
 * Locked public ladder painted on the card.
 * Proof Sprint is retired and must not appear.
 * Must stay equal to Consultation, Pilot, Launch, and Care.
 */
export const OG_CARD_SKU_LINE =
  'Consultation $300/hr, Pilot $3,997 (includes 1 Adapter), Launch $14,500 (up to 3 Adapters), Care $1,997/mo';

/** Catalog composition the SKU line must stay equal to. */
export const OG_CARD_SKU_FROM_OFFERS = `${CONSULTATION.name} ${CONSULTATION.price}/hr, ${PILOT.name} ${PILOT.price} (includes ${ADAPTER_INCLUDED_ON_PILOT} Adapter), ${LAUNCH.name} ${LAUNCH.price} (up to ${ADAPTER_INCLUDED_ON_LAUNCH} Adapters), ${CARE.name} ${CARE.price}`;

export const OG_CARD_BOOKING_LINE = 'Book a 30-minute intro.';

export const OG_CARD_URL = 'revealuistudio.com';

export const OG_CARD_PLATE = '#060d1a';
