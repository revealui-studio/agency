/**
 * Buyer-facing Consultation copy. The book page, the confirmation draft,
 * and the calendar invite share these sentences.
 *
 * Do not describe a fee as waived or free.
 * Pilot and Launch each include setup on one domain. Each extra root domain is $297 (Owner Edition, Pilot, and Launch).
 * The Stripe SKU stays stage-b. The buyer invite is the calendar event.
 */

import { consultationDueCents, consultationHourCount } from './consultation-hours.ts';
import { formatConsultationRange } from './consultation-slots.ts';
import { DOMAIN_ADD_ON_LABEL } from './domain-pack.ts';
import {
  CONSULTATION_DELIVERABLE,
  CONSULTATION_PRICE,
  DOMAIN_ADD_ON_LINE_ITEM,
  SETUP_ON_ONE_DOMAIN,
  STAGE_B_CENTS,
  STAGE_B_PRICE,
} from './engagements.ts';
import { CONTACT_EMAIL } from './site.ts';

export const CONSULTATION_BOOK_INTRO =
  'A paid working session of 1 to 8 hours, on a video call, to scope your work. Weekday slots in Eastern Time, 9:00 AM to 5:00 PM. $300 per hour.';

export const STAGE_B_ADDON = SETUP_ON_ONE_DOMAIN;

export const STAGE_B_CHECKBOX = DOMAIN_ADD_ON_LINE_ITEM;

/** Book-page helper. First domain setup is included in Pilot and Launch. */
export const STAGE_B_HELPER =
  'Pilot and Launch each include setup on one domain. Each extra root domain is $297 (Owner Edition, Pilot, and Launch).';

/** Network book link. The pack is on the order. Do not say the fee was removed. */
export const STAGE_B_ON_ORDER = `${DOMAIN_ADD_ON_LABEL} is included on this order.`;

export const STAGE_B_DETAIL =
  'Optional. Opens your shared working materials on a domain you already own, including the scope note, proof-gap map, stack sketch, onboarding page, and a short walkthrough. We handle DNS attachment.';

export const CONSULTATION_HOLD_NOTE =
  'Checkout stays open for up to 40 minutes. Your time slot stays reserved while payment is processing.';

/** Second use of a network Consultation link after a Checkout Session exists. */
export const NETWORK_LINK_USED =
  'This network Consultation link has already been used. Email founder@revealui.com if you need a fresh booking link.';

export const CONSULTATION_AFTER_PAY =
  'After payment, your video call link arrives in the confirmation email and on the calendar invite.';

export const CONSULTATION_SUCCESS =
  'Payment received. Your video call link is in your confirmation email and on your calendar invite.';

export const CONSULTATION_MEET_FALLBACK = 'The video call link is on the calendar invite.';

export const CONSULTATION_PREP_BODY =
  'Send the system or workflow you want to look at and the questions you want answered. A link is usually enough.';

export const CONSULTATION_CANCEL =
  'Checkout canceled. Any unpaid slot reservation is released automatically when checkout expires.';

export const CONSULTATION_CHANGE_POLICY = [
  'At least 24 hours before the scheduled start: choose a full refund of Consultation time or one free reschedule.',
  'Less than 24 hours before the scheduled start: one free reschedule. No automatic refund of Consultation time.',
  'No-shows are not eligible for an automatic refund. If RevealUI Studio cancels, choose a full refund of Consultation time or a new date.',
  `Undelivered ${DOMAIN_ADD_ON_LABEL} work is refundable. Delivered work follows the scope agreed before work starts.`,
] as const;

export const CONSULTATION_CHANGE_CONTACT = `Email ${CONTACT_EMAIL} with your booking reference to cancel or reschedule. Notice is measured from when your email is received relative to the scheduled start time.`;

export const CONSULTATION_READY_HINT =
  'Pick a time slot, then enter your name and email to continue to payment.';

/** Booked length as the buyer and the calendar title say it. */
export function consultationHourPhrase(hours: number): string {
  const count = consultationHourCount(hours);
  return count === 1 ? '1 hour' : `${count} hours`;
}

/** Shared by the book pay bar, the confirmation draft, the owner notice, and the calendar invite. */
export function consultationRateLine(hours: number): string {
  return `${consultationHourPhrase(hours)} at ${CONSULTATION_PRICE} per hour.`;
}

/** Google Calendar event title. The length is the same count Checkout charges. */
export function consultationCalendarSummary(input: {
  readonly mode: 'hold' | 'paid';
  readonly hours: number;
  readonly name: string;
}): string {
  const length = consultationHourPhrase(input.hours);
  if (input.mode === 'hold') return `Hold, RevealUI Studio Consultation, ${length}`;
  return `RevealUI Studio Consultation, ${length}, ${input.name}`;
}

export interface ConsultationReceipt {
  readonly label: string;
  readonly stageB: boolean;
}

const RECEIPT_STORAGE_KEY = 'consultation-receipt';

export function bookingIdFromCheckoutUrl(checkoutUrl: string): string {
  try {
    const parsed = new URL(checkoutUrl, 'https://revealuistudio.com');
    return parsed.searchParams.get('booking') ?? '';
  } catch {
    return '';
  }
}

/** Remember the slot for the success page after Stripe returns to this browser. */
export function rememberConsultationReceipt(bookingId: string, receipt: ConsultationReceipt): void {
  if (!bookingId || typeof sessionStorage === 'undefined') return;
  sessionStorage.setItem(RECEIPT_STORAGE_KEY, JSON.stringify({ bookingId, ...receipt }));
}

export function readConsultationReceipt(bookingId: string): ConsultationReceipt | null {
  if (!bookingId || typeof sessionStorage === 'undefined') return null;
  const raw = sessionStorage.getItem(RECEIPT_STORAGE_KEY);
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    const storedId =
      'bookingId' in parsed && typeof parsed.bookingId === 'string' ? parsed.bookingId : '';
    const label = 'label' in parsed && typeof parsed.label === 'string' ? parsed.label : '';
    const stageB = 'stageB' in parsed && parsed.stageB === true;
    if (storedId !== bookingId || label.length === 0) return null;
    return { label, stageB };
  } catch {
    return null;
  }
}

export function consultationEmptySlots(hours: number): string {
  const unit = hours === 1 ? 'hour' : 'hours';
  return `No open contiguous slots for ${hours} ${unit} right now. Try a shorter length or email ${CONTACT_EMAIL}.`;
}

/** Due today. A network order keeps the pack on the Session and charges Consultation only. */
export function consultationBookDueCents(
  hours: number,
  stageB: boolean,
  packOnOrder: boolean,
): number {
  const consultation = consultationDueCents(consultationHourCount(hours));
  if (packOnOrder) return consultation;
  return consultation + (stageB ? STAGE_B_CENTS : 0);
}

export function consultationStageLine(stageB: boolean): string {
  if (stageB) return `The ${DOMAIN_ADD_ON_LABEL} (${STAGE_B_PRICE}) is on this payment.`;
  return 'This payment is the consultation only.';
}

export function consultationWhenLine(start: string, end: string): string {
  return `When: ${formatConsultationRange(new Date(start), new Date(end))}`;
}

export interface PaidBookingView {
  readonly kind: 'paid';
  readonly start: string;
  readonly end: string;
  readonly meetLink: string | null;
  readonly stageB: boolean;
}

export type ConsultationBookingView =
  | PaidBookingView
  | { readonly kind: 'pending' }
  | { readonly kind: 'missing' };

function asViewRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

/** Accept only a Google Meet https URL. Anything else stays off the success page. */
export function googleMeetUrl(value: unknown): string | null {
  if (typeof value !== 'string' || value.trim() === '') return null;
  try {
    const url = new URL(value.trim());
    if (url.protocol !== 'https:' || url.hostname !== 'meet.google.com') return null;
    return url.toString();
  } catch {
    return null;
  }
}

/** Public booking payload from GET /api/consultation/booking. Omits buyer identity. */
export function parseConsultationBookingPayload(body: unknown): ConsultationBookingView {
  const record = asViewRecord(body);
  if (record?.ok !== true) {
    return record?.reason === 'pending' ? { kind: 'pending' } : { kind: 'missing' };
  }
  if (typeof record.start !== 'string' || typeof record.end !== 'string')
    return { kind: 'missing' };
  if (!Number.isFinite(Date.parse(record.start)) || !Number.isFinite(Date.parse(record.end))) {
    return { kind: 'missing' };
  }
  if (typeof record.stage_b !== 'boolean') return { kind: 'missing' };
  return {
    kind: 'paid',
    start: new Date(record.start).toISOString(),
    end: new Date(record.end).toISOString(),
    meetLink: googleMeetUrl(record.meet_link),
    stageB: record.stage_b,
  };
}

export function confirmationSubject(start: string, end: string): string {
  return `RevealUI Studio Consultation, ${formatConsultationRange(new Date(start), new Date(end))}`;
}

export function confirmationText(booking: {
  readonly start: string;
  readonly end: string;
  readonly hours: number;
  readonly company: string | null;
  readonly stage_b: boolean;
  readonly meet_link: string | null;
}): string {
  const meet = booking.meet_link ?? CONSULTATION_MEET_FALLBACK;
  const lines = [
    'Payment received for your RevealUI Studio Consultation.',
    '',
    consultationWhenLine(booking.start, booking.end),
    consultationRateLine(booking.hours),
    `Video call: ${meet}`,
  ];
  if (booking.company) lines.push(`Company: ${booking.company}`);
  lines.push(
    consultationStageLine(booking.stage_b),
    `Your session includes: ${CONSULTATION_DELIVERABLE}`,
    '',
    `Prep: ${CONSULTATION_PREP_BODY}`,
    'Changes:',
    ...CONSULTATION_CHANGE_POLICY,
    CONSULTATION_CHANGE_CONTACT,
    `Questions: ${CONTACT_EMAIL}`,
  );
  return lines.join('\n');
}

/** Guest-visible calendar description. No internal desk notes. */
export function calendarInviteDescription(booking: {
  readonly start: string;
  readonly end: string;
  readonly hours: number;
  readonly company: string | null;
  readonly stage_b: boolean;
}): string {
  const lines = [
    consultationWhenLine(booking.start, booking.end),
    consultationRateLine(booking.hours),
  ];
  if (booking.company) lines.push(`Company: ${booking.company}`);
  lines.push(
    consultationStageLine(booking.stage_b),
    `Your session includes: ${CONSULTATION_DELIVERABLE}`,
    `Prep: ${CONSULTATION_PREP_BODY}`,
    'Changes:',
    ...CONSULTATION_CHANGE_POLICY,
    CONSULTATION_CHANGE_CONTACT,
    `Questions: ${CONTACT_EMAIL}`,
  );
  return lines.join('\n');
}
