import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import type { Booking } from '@/lib/consultation-booking';
import {
  CONSULTATION_MEET_FALLBACK,
  calendarInviteDescription,
  confirmationSubject,
  confirmationText,
  googleMeetUrl,
  parseConsultationBookingPayload,
} from '@/lib/consultation-buyer';
import { buildOwnerPaidNotice } from '@/lib/consultation-owner';
import { CONSULTATION, CONSULTATION_DELIVERABLE } from '@/lib/engagements';

const repoRoot = path.resolve(import.meta.dirname, '../../..');

const booking: Booking = {
  booking_id: 'book_copy',
  start: '2026-01-07T14:00:00.000Z',
  end: '2026-01-07T15:00:00.000Z',
  hours: 1,
  name: 'Ada Buyer',
  email: 'ada@example.com',
  company: null,
  stage_b: false,
  stage_b_fee: 'none',
  network_jti: null,
  status: 'paid_scheduled',
  expires_at: '2026-01-07T14:00:00.000Z',
  event_id: 'evt_copy',
  meet_link: null,
  stripe_session_id: 'cs_copy',
};

describe('consultation mail copy', () => {
  it('keeps the session deliverable distinct from the optional domain pack', () => {
    expect(CONSULTATION.description).toBe(
      'A paid session of 1 to 8 hours, on a video call, to scope your work.',
    );
    expect(CONSULTATION.description).not.toContain(CONSULTATION_DELIVERABLE);
    expect(CONSULTATION.includes).not.toContain(CONSULTATION_DELIVERABLE);
    expect(CONSULTATION_DELIVERABLE).toBe(
      'Scoped follow-up emails (Pending, Resolved, and Cancelled statuses) and an Action Asset Bundle, all within booked hours.',
    );
    expect(CONSULTATION_DELIVERABLE).not.toMatch(/each extra domain|Domain add-on/i);
    expect(CONSULTATION.description).not.toMatch(/each extra domain|Domain add-on/i);
    for (const stage_b of [false, true]) {
      const input = { ...booking, stage_b };
      for (const text of [confirmationText(input), calendarInviteDescription(input)]) {
        expect(text).toContain(`Your session includes: ${CONSULTATION_DELIVERABLE}`);
        expect(text).toContain(
          stage_b
            ? 'The Domain add-on ($297) is on this payment.'
            : 'This payment is the consultation only.',
        );
        expect(text).not.toMatch(/living pack|session share URL|one business day/i);
      }
    }
  });

  it('keeps RevealUI Studio, Google Meet, and no em dash in buyer and owner text', () => {
    const subject = confirmationSubject(booking.start, booking.end);
    const text = confirmationText(booking);
    expect(subject).toContain('RevealUI Studio');
    expect(text).toContain(`Video call: ${CONSULTATION_MEET_FALLBACK}`);
    expect(text).not.toContain('Google Meet');
    expect(text).not.toContain('The Meet link');
    expect(`${subject}\n${text}`).not.toContain('\u2014');
    const notice = buildOwnerPaidNotice(booking, null);
    expect(notice.subject).toContain('RevealUI Studio');
    expect(notice.text).toContain('1 hour at $300 per hour.');
    // The founder notice keeps its own Google Meet label and fallback text.
    expect(notice.text).toContain('Google Meet: The Google Meet link is on the calendar invite.');
    expect(notice.text).toContain('Domain add-on: no');
    expect(notice.text).not.toContain('Stage B:');
    expect(notice.text).not.toContain('\u2014');
    expect(notice.to).toBe('founder@revealui.com');
    const withAddOn = buildOwnerPaidNotice({ ...booking, stage_b: true }, null);
    expect(withAddOn.text).toContain('Domain add-on: yes');
    expect(withAddOn.text).not.toContain('Stage B:');
  });

  it('does not mount the product wordmark on Studio consultation mail', () => {
    const files = [
      'app/lib/consultation-buyer.ts',
      'app/lib/consultation-owner.ts',
      'server/consultation-owner-mail.ts',
      'app/components/ConsultationHeader.tsx',
    ];
    const hits = files.filter((rel) =>
      readFileSync(path.join(repoRoot, rel), 'utf8').includes('RevealUIWordmark'),
    );
    expect(hits).toEqual([]);
    const doc = readFileSync(path.join(repoRoot, 'docs/consultation-confirm-email.md'), 'utf8');
    expect(doc).toContain('Google Meet:');
    expect(doc).toContain('Do not mount the product `RevealUIWordmark`');
    expect(doc).not.toContain('The Meet link');
    expect(doc).not.toMatch(/(^|\n)Meet:/);
    expect(doc).not.toContain('\u2014');
  });

  it('accepts a Google Meet URL and drops anything else', () => {
    expect(googleMeetUrl('https://meet.google.com/lookup/book_copy')).toBe(
      'https://meet.google.com/lookup/book_copy',
    );
    expect(googleMeetUrl('http://meet.google.com/abc-defg-hij')).toBeNull();
    expect(googleMeetUrl('https://example.com/meet')).toBeNull();
    expect(googleMeetUrl('javascript:alert(1)')).toBeNull();
    expect(
      parseConsultationBookingPayload({
        ok: true,
        start: booking.start,
        end: booking.end,
        meet_link: 'https://meet.google.com/lookup/book_copy',
        stage_b: false,
      }),
    ).toMatchObject({
      kind: 'paid',
      meetLink: 'https://meet.google.com/lookup/book_copy',
      stageB: false,
    });
    expect(parseConsultationBookingPayload({ ok: false, reason: 'pending' })).toEqual({
      kind: 'pending',
    });
    expect(
      parseConsultationBookingPayload({
        ok: true,
        start: booking.start,
        end: booking.end,
        meet_link: 'https://example.com/not-meet',
        stage_b: true,
      }),
    ).toMatchObject({ kind: 'paid', meetLink: null, stageB: true });
  });
});
