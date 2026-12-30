import '@testing-library/jest-dom/vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  CONSULTATION_AFTER_PAY,
  CONSULTATION_CANCEL,
  CONSULTATION_CHANGE_POLICY,
  CONSULTATION_SUCCESS,
  NETWORK_LINK_USED,
  rememberConsultationReceipt,
  STAGE_B_CHECKBOX,
  STAGE_B_HELPER,
  STAGE_B_ON_ORDER,
} from '@/lib/consultation-buyer';
import { CONSULTATION_DELIVERABLE } from '@/lib/engagements';
import {
  ConsultationBookCancelPage,
  ConsultationBookPage,
  ConsultationBookSuccessPage,
} from '@/routes/ConsultationBookPage';

const previousFetch = globalThis.fetch;

afterEach(() => {
  vi.stubGlobal('fetch', previousFetch);
  window.history.pushState({}, '', '/');
});

describe('ConsultationBookPage', () => {
  it('renders booking chrome from presentation and does not handroll slot radios', () => {
    const source = readFileSync(
      resolve(process.cwd(), 'app/routes/ConsultationBookPage.tsx'),
      'utf8',
    );
    expect(source).toContain("from '@revealui/presentation'");
    expect(source).toContain('<BookingCalendar');
    expect(source).toContain('<FormField');
    expect(source).toContain('<Select');
    expect(source).toContain('<Input');
    expect(source).not.toContain('<Checkbox');
    expect(source).toContain('<Button');
    expect(source).toContain('<Card');
    expect(source).toContain('<CardFooter');
    expect(source).toContain('<LinkButton');
    expect(source).toContain('STAGE_B_HELPER');
    expect(source).not.toContain('Add the domain pack');
    expect(source).not.toMatch(/<button\b/);
    expect(source).not.toMatch(/<select\b/);
    expect(source).not.toMatch(/<input\b/);
    expect(source).not.toMatch(/type="radio"/);
  });

  it('saves a slot without Stage B and redirects to Checkout', async () => {
    let posted: unknown;
    vi.stubGlobal('fetch', (input: RequestInfo | URL, init?: RequestInit) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
      if (url.includes('/api/consultation/availability')) {
        return Promise.resolve(
          new Response(
            JSON.stringify({
              timezone: 'America/New_York',
              hours: 1,
              slots: [
                {
                  start: '2026-01-07T14:00:00.000Z',
                  end: '2026-01-07T15:00:00.000Z',
                  label: 'Wed, Jan 7 · 9:00 AM to 10:00 AM ET',
                },
              ],
            }),
            { status: 200, headers: { 'content-type': 'application/json' } },
          ),
        );
      }
      if (url.includes('/api/consultation/book')) {
        posted = JSON.parse(String(init?.body));
        return Promise.resolve(
          new Response(
            JSON.stringify({
              booking_id: 'book_1',
              checkout_url: 'https://checkout.stripe.com/c/pay/cs_test',
            }),
            { status: 200, headers: { 'content-type': 'application/json' } },
          ),
        );
      }
      return Promise.resolve(new Response('no', { status: 500 }));
    });

    const onCheckout = vi.fn();
    const view = render(<ConsultationBookPage onCheckout={onCheckout} />);
    expect(view.container.querySelector('[data-slot="booking-calendar"]')).toBeTruthy();
    expect(screen.getByText(CONSULTATION_DELIVERABLE)).toBeInTheDocument();
    expect(view.container.textContent ?? '').not.toMatch(/waive/i);
    for (const policy of CONSULTATION_CHANGE_POLICY)
      expect(screen.getByText(policy)).toBeInTheDocument();
    expect(view.container.textContent ?? '').not.toContain('calendar.google.com');
    expect(screen.queryByRole('checkbox', { name: STAGE_B_CHECKBOX })).toBeNull();
    expect(screen.getByText(STAGE_B_HELPER)).toBeInTheDocument();
    expect(screen.getByText(CONSULTATION_AFTER_PAY)).toBeInTheDocument();
    expect(screen.getByText('1 hour at $300 per hour.')).toBeInTheDocument();
    expect(
      await screen.findByRole('radiogroup', { name: 'Open slots for 1 hour (Eastern Time)' }),
    ).toBeInTheDocument();
    expect(view.container.textContent ?? '').not.toContain('Add the domain pack');
    expect(view.container.textContent ?? '').not.toMatch(/\bStage B\b/);
    expect((view.container.textContent ?? '').replaceAll('Google Meet', '')).not.toMatch(
      /\bMeet\b/,
    );
    expect(view.container.textContent ?? '').not.toContain('\u2014');
    fireEvent.click(await screen.findByRole('radio', { name: /9:00 AM/ }));
    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Ada Buyer' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'ada@example.com' } });
    fireEvent.click(screen.getByRole('button', { name: 'Continue to payment' }));

    await waitFor(() => {
      expect(onCheckout).toHaveBeenCalledWith('https://checkout.stripe.com/c/pay/cs_test');
    });
    expect(posted).toMatchObject({
      start: '2026-01-07T14:00:00.000Z',
      hours: 1,
      name: 'Ada Buyer',
      email: 'ada@example.com',
      stage_b: false,
    });
    expect(sessionStorage.getItem('consultation-receipt')).toBeNull();
  });

  it('keeps the pay summary in document flow below the sm breakpoint', async () => {
    vi.stubGlobal('fetch', (input: RequestInfo | URL) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
      if (url.includes('/api/consultation/availability')) {
        return Promise.resolve(
          new Response(
            JSON.stringify({
              timezone: 'America/New_York',
              hours: 1,
              slots: [
                {
                  start: '2026-10-25T13:00:00.000Z',
                  end: '2026-10-25T14:00:00.000Z',
                  label: 'Sun, Oct 25 · 9:00 AM to 10:00 AM ET',
                },
              ],
            }),
            { status: 200, headers: { 'content-type': 'application/json' } },
          ),
        );
      }
      return Promise.resolve(new Response('no', { status: 500 }));
    });
    const view = render(<ConsultationBookPage />);
    const calendar = view.container.querySelector('[data-slot="booking-calendar"]');
    const paybar = view.container.querySelector('[data-consultation-paybar]');
    if (!calendar || !paybar) throw new Error('paybar');
    expect(paybar.className.split(/\s+/)).toContain('static');
    expect(paybar.className.split(/\s+/)).toContain('sm:fixed');
    expect(paybar.className.split(/\s+/)).not.toContain('fixed');
    expect(
      calendar.compareDocumentPosition(paybar) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    const form = paybar?.closest('form');
    expect(form?.className).toContain('sm:pb-[calc(var(--consultation-paybar-height,12rem)+1rem)]');
    expect(form?.className ?? '').not.toMatch(
      /(^|\s)pb-\[calc\(var\(--consultation-paybar-height,12rem\)\+1rem\)\]/,
    );
    expect(await screen.findByRole('button', { name: 'Continue to payment' })).toBeInTheDocument();
  });

  it('forces the domain pack on a signed link and keeps due at the consultation', async () => {
    window.history.pushState({}, '', '/consultation/book?nw=signed-token&hours=1');
    let posted: unknown;
    vi.stubGlobal('fetch', (input: RequestInfo | URL, init?: RequestInit) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
      if (url.includes('/api/consultation/network-status')) {
        return Promise.resolve(
          new Response(
            JSON.stringify({
              ok: true,
              expires_at: '2026-01-09T15:00:00.000Z',
              email_hint: 'a***@example.com',
            }),
            { status: 200, headers: { 'content-type': 'application/json' } },
          ),
        );
      }
      if (url.includes('/api/consultation/availability')) {
        return Promise.resolve(
          new Response(
            JSON.stringify({
              timezone: 'America/New_York',
              hours: 1,
              slots: [
                {
                  start: '2026-01-07T14:00:00.000Z',
                  end: '2026-01-07T15:00:00.000Z',
                  label: 'Wed, Jan 7 · 9:00 AM to 10:00 AM ET',
                },
              ],
            }),
            { status: 200, headers: { 'content-type': 'application/json' } },
          ),
        );
      }
      if (url.includes('/api/consultation/book')) {
        posted = JSON.parse(String(init?.body));
        return Promise.resolve(
          new Response(
            JSON.stringify({
              booking_id: 'book_net',
              checkout_url: 'https://checkout.stripe.com/c/pay/cs_net',
            }),
            { status: 200, headers: { 'content-type': 'application/json' } },
          ),
        );
      }
      return Promise.resolve(new Response('no', { status: 500 }));
    });

    const view = render(<ConsultationBookPage onCheckout={vi.fn()} />);
    expect(window.location.search).toBe('?hours=1');
    expect(await screen.findByText(STAGE_B_ON_ORDER)).toBeInTheDocument();
    expect(screen.queryByRole('checkbox', { name: STAGE_B_CHECKBOX })).toBeNull();
    expect(screen.getByText('Due today $300.')).toBeInTheDocument();
    expect(view.container.textContent ?? '').not.toMatch(
      /\bwaiv(e|ed)\b|\bfree Stage B\b|\bsometimes free\b/i,
    );
    fireEvent.click(await screen.findByRole('radio', { name: /9:00 AM/ }));
    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Ada Buyer' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'ada@example.com' } });
    fireEvent.click(screen.getByRole('button', { name: 'Continue to payment' }));
    await waitFor(() => {
      expect(posted).toMatchObject({
        stage_b: true,
        network_token: 'signed-token',
        hours: 1,
      });
    });
    window.history.pushState({}, '', '/');
  });

  it('keeps a signed link after URL scrubbing and a page remount', async () => {
    window.history.pushState({}, '', '/consultation/book?nw=signed-token&hours=2');
    const statusRequests: string[] = [];
    vi.stubGlobal('fetch', (input: RequestInfo | URL) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
      if (url.includes('/api/consultation/network-status')) {
        statusRequests.push(url);
        return Promise.resolve(new Response(JSON.stringify({ ok: true }), { status: 200 }));
      }
      return Promise.resolve(
        new Response(JSON.stringify({ slots: [] }), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        }),
      );
    });
    const first = render(<ConsultationBookPage />);
    expect(await screen.findByText(STAGE_B_ON_ORDER)).toBeInTheDocument();
    expect(window.location.search).toBe('?hours=2');
    first.unmount();

    render(<ConsultationBookPage />);
    expect(await screen.findByText(STAGE_B_ON_ORDER)).toBeInTheDocument();
    expect(statusRequests).toEqual([
      '/api/consultation/network-status?nw=signed-token',
      '/api/consultation/network-status?nw=signed-token',
    ]);
  });

  it('keeps the optional pack when the signed link does not verify', async () => {
    window.history.pushState({}, '', '/consultation/book?nw=tampered');
    vi.stubGlobal('fetch', (input: RequestInfo | URL) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
      if (url.includes('/api/consultation/network-status')) {
        return Promise.resolve(
          new Response(JSON.stringify({ ok: false }), {
            status: 200,
            headers: { 'content-type': 'application/json' },
          }),
        );
      }
      return Promise.resolve(
        new Response(JSON.stringify({ timezone: 'America/New_York', hours: 1, slots: [] }), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        }),
      );
    });
    render(<ConsultationBookPage />);
    expect(screen.queryByRole('checkbox', { name: STAGE_B_CHECKBOX })).toBeNull();
    expect(await screen.findByText(STAGE_B_HELPER)).toBeInTheDocument();
    expect(screen.queryByText(STAGE_B_ON_ORDER)).not.toBeInTheDocument();
    expect(screen.getByText('Due today $300.')).toBeInTheDocument();
    window.history.pushState({}, '', '/');
  });

  it('does not confirm a payment from a direct URL or browser receipt', () => {
    window.history.pushState({}, '', '/consultation/book/success?booking=book_ux');
    rememberConsultationReceipt('book_ux', { label: 'Unverified local slot', stageB: false });
    render(<ConsultationBookSuccessPage />);
    expect(screen.queryByText(CONSULTATION_SUCCESS)).not.toBeInTheDocument();
    expect(screen.queryByText('Unverified local slot')).not.toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('could not verify');
    window.history.pushState({}, '', '/');
    sessionStorage.removeItem('consultation-receipt');
  });

  it('shows payment and schedule only after the server confirms them', async () => {
    window.history.pushState(
      {},
      '',
      '/consultation/book/success?booking=book_ux&session_id=cs_test_1',
    );
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        new Response(
          JSON.stringify({
            status: 'confirmed',
            start: '2026-01-07T14:00:00.000Z',
            end: '2026-01-07T16:00:00.000Z',
            hours: 2,
            stage_b: false,
          }),
        ),
      ),
    );
    render(<ConsultationBookSuccessPage />);
    expect(await screen.findByRole('heading', { name: 'Consultation booked' })).toBeInTheDocument();
    expect(screen.getByText(CONSULTATION_SUCCESS)).toBeInTheDocument();
    expect(screen.getByText('2 hours at $300 per hour.')).toBeInTheDocument();
    expect(screen.getByText(CONSULTATION_DELIVERABLE)).toBeInTheDocument();
    expect(window.location.search).not.toContain('cs_test_1');
    window.history.pushState({}, '', '/');
  });

  it('does not turn a pending payment or failed lookup into a confirmation', async () => {
    window.history.pushState(
      {},
      '',
      '/consultation/book/success?booking=book_ux&session_id=cs_test_1',
    );
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(new Response(JSON.stringify({ status: 'pending' }))),
    );
    const pending = render(<ConsultationBookSuccessPage />);
    expect(await screen.findByText(/Your booking is not confirmed yet/)).toBeInTheDocument();
    expect(screen.queryByText(CONSULTATION_SUCCESS)).not.toBeInTheDocument();
    expect(screen.queryByText(CONSULTATION_DELIVERABLE)).not.toBeInTheDocument();
    pending.unmount();
    window.history.pushState(
      {},
      '',
      '/consultation/book/success?booking=unknown&session_id=cs_test_1',
    );
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('{}', { status: 404 })));
    render(<ConsultationBookSuccessPage />);
    expect(await screen.findByText(/We could not verify a booking/)).toBeInTheDocument();
    window.history.pushState({}, '', '/');
  });

  it('keeps the pay control and fields full width for a narrow viewport', async () => {
    window.history.pushState({}, '', '/consultation/book');
    const availability: string[] = [];
    vi.stubGlobal('fetch', (input: RequestInfo | URL) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
      if (url.includes('/api/consultation/availability')) availability.push(url);
      return Promise.resolve(
        new Response(JSON.stringify({ timezone: 'America/New_York', hours: 1, slots: [] }), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        }),
      );
    });
    render(<ConsultationBookPage />);
    const pay = await screen.findByRole('button', { name: 'Continue to payment' });
    expect(pay.className).toContain('w-full');
    expect(pay.className).toContain('min-h-12');
    const dock = pay.closest('[data-consultation-paybar]');
    expect(dock?.className.split(/\s+/)).toContain('static');
    expect(dock?.className.split(/\s+/)).not.toContain('fixed');
    expect(dock?.className).toContain('sm:fixed');
    expect(dock?.className).toContain('sm:bottom-[var(--cookie-banner-height,0px)]');
    expect(screen.getByLabelText('Company (optional)')).toBeInTheDocument();
    const name = screen.getByLabelText('Name');
    expect(name.className).toContain('w-full');
    expect(name.className).toContain('text-base');
    expect(screen.queryByRole('checkbox', { name: STAGE_B_CHECKBOX })).toBeNull();
    expect(screen.getByText(STAGE_B_HELPER)).toBeInTheDocument();
    expect(screen.getByText('1 hour at $300 per hour.')).toBeInTheDocument();
    expect(screen.getByText('Due today $300.')).toBeInTheDocument();
    expect(window.location.search).toBe('?hours=1');
    expect(
      await screen.findByText(
        'No open contiguous slots for 1 hour right now. Try a shorter length or email founder@revealui.com.',
      ),
    ).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText('Consultation length (1 to 8 hours)'), {
      target: { value: '2' },
    });
    expect(
      await screen.findByText(
        'No open contiguous slots for 2 hours right now. Try a shorter length or email founder@revealui.com.',
      ),
    ).toBeInTheDocument();
    expect(screen.getByText('2 hours at $300 per hour.')).toBeInTheDocument();
    expect(screen.getByText('Due today $600.')).toBeInTheDocument();
    await waitFor(() => {
      expect(window.location.search).toBe('?hours=2');
      expect(availability.some((url) => url.includes('hours=2'))).toBe(true);
    });
  });

  it('shows the unconfigured calendar state when booking is not set up', async () => {
    vi.stubGlobal('fetch', () =>
      Promise.resolve(
        new Response(JSON.stringify({ error: 'calendar-unconfigured' }), {
          status: 503,
          headers: { 'content-type': 'application/json' },
        }),
      ),
    );
    render(<ConsultationBookPage />);
    expect(
      await screen.findByText('Booking is not available on this server yet.'),
    ).toBeInTheDocument();
    expect(screen.queryByRole('radio')).toBeNull();
    expect(screen.getByRole('button', { name: 'Continue to payment' })).toBeDisabled();
  });

  it('retries a failed slot load from the presentation button', async () => {
    let calls = 0;
    vi.stubGlobal('fetch', () => {
      calls += 1;
      if (calls === 1) return Promise.resolve(new Response('no', { status: 500 }));
      return Promise.resolve(
        new Response(JSON.stringify({ timezone: 'America/New_York', hours: 1, slots: [] }), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        }),
      );
    });
    render(<ConsultationBookPage />);
    expect(await screen.findByText('Could not load open slots.')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(
      await screen.findByText(
        'No open contiguous slots for 1 hour right now. Try a shorter length or email founder@revealui.com.',
      ),
    ).toBeInTheDocument();
    expect(calls).toBeGreaterThan(1);
  });

  it('shows the used-link message when a network Consultation link is already redeemed', async () => {
    vi.stubGlobal('fetch', (input: RequestInfo | URL) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
      if (url.includes('/api/consultation/availability')) {
        return Promise.resolve(
          new Response(
            JSON.stringify({
              timezone: 'America/New_York',
              hours: 1,
              slots: [
                {
                  start: '2026-01-07T14:00:00.000Z',
                  end: '2026-01-07T15:00:00.000Z',
                  label: 'Wed, Jan 7 · 9:00 AM to 10:00 AM ET',
                },
              ],
            }),
            { status: 200, headers: { 'content-type': 'application/json' } },
          ),
        );
      }
      if (url.includes('/api/consultation/book')) {
        return Promise.resolve(
          new Response(JSON.stringify({ error: 'network-redeemed', message: NETWORK_LINK_USED }), {
            status: 409,
            headers: { 'content-type': 'application/json' },
          }),
        );
      }
      return Promise.resolve(new Response('no', { status: 500 }));
    });
    render(<ConsultationBookPage />);
    fireEvent.click(await screen.findByRole('radio', { name: /9:00 AM/ }));
    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Ada Buyer' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'ada@example.com' } });
    fireEvent.click(screen.getByRole('button', { name: 'Continue to payment' }));
    expect(await screen.findByText(NETWORK_LINK_USED)).toBeInTheDocument();
    expect(screen.queryByText('That slot was just taken. Pick another.')).toBeNull();
  });

  it('keeps a device-width viewport on the studio document', () => {
    const html = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8');
    expect(html).toContain('name="viewport"');
    expect(html).toContain('width=device-width');
  });
});

describe('ConsultationBookCancelPage', () => {
  it('offers a full-width return to the book page', () => {
    render(<ConsultationBookCancelPage />);
    expect(screen.getByRole('heading', { name: 'Checkout canceled' })).toBeInTheDocument();
    expect(screen.getByText(CONSULTATION_CANCEL)).toBeInTheDocument();
    const again = screen.getByRole('link', { name: 'Pick another time' });
    expect(again).toHaveAttribute('href', '/consultation/book');
    expect(again.className).toContain('w-full');
    expect(again.className).toContain('min-h-12');
  });
  it('treats a calendar-unavailable 503 as a temporary failure with an email fallback', async () => {
    vi.stubGlobal('fetch', () =>
      Promise.resolve(
        new Response(
          JSON.stringify({
            error: 'calendar-unavailable',
            message: 'Open slots cannot be loaded right now. Try again shortly.',
          }),
          { status: 503, headers: { 'content-type': 'application/json' } },
        ),
      ),
    );
    render(<ConsultationBookPage />);
    expect(await screen.findByText('Could not load open slots.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument();
    expect(screen.queryByText('Booking is not available on this server yet.')).toBeNull();
    expect(screen.getByText(/Prefer to book by email\?/)).toBeInTheDocument();
  });

  it('ignores the retired stage_b query parameter', async () => {
    window.history.pushState({}, '', '/consultation/book?hours=1&stage_b=true');
    const posted: unknown[] = [];
    vi.stubGlobal('fetch', (input: RequestInfo | URL, init?: RequestInit) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
      if (url.includes('/api/consultation/book') && init?.body) {
        posted.push(JSON.parse(String(init.body)));
        return Promise.resolve(
          new Response(
            JSON.stringify({
              booking_id: 'book_q',
              checkout_url: 'https://checkout.stripe.com/c/pay/cs_test_q',
            }),
            { status: 200, headers: { 'content-type': 'application/json' } },
          ),
        );
      }
      return Promise.resolve(
        new Response(
          JSON.stringify({
            timezone: 'America/New_York',
            hours: 1,
            slots: [
              {
                start: '2026-01-07T14:00:00.000Z',
                end: '2026-01-07T15:00:00.000Z',
                label: '9:00 AM',
              },
            ],
          }),
          { status: 200, headers: { 'content-type': 'application/json' } },
        ),
      );
    });
    render(<ConsultationBookPage onCheckout={() => {}} />);
    fireEvent.click(await screen.findByRole('radio', { name: /9:00 AM/ }));
    expect(screen.getByText('Due today $300.')).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Ada Buyer' } });
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'ada@example.com' } });
    fireEvent.click(screen.getByRole('button', { name: 'Continue to payment' }));
    await waitFor(() => {
      expect(posted).toHaveLength(1);
    });
    expect(posted[0]).toMatchObject({ stage_b: false });
  });
});
