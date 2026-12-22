import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HOME_SECTIONS, HomeSections } from '@/components/agency/HomeSections';
import { AI_AGENT_SETUP_LABEL } from '@/content/ai-agent-setup';
import { findBannedToolNames } from '@/lib/buyer-facing-names';

describe('HomeSections', () => {
  it('renders the four locked sections in order', () => {
    render(<HomeSections />);
    const headings = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent);
    expect(headings).toEqual([
      'Start with one job',
      'Built it yourself? We take it to production.',
      'You own it. Agent tool calls and tasks leave receipts you can check.',
      'Consultation, Pilot, Launch',
    ]);
  });

  it('puts the AI Agent Setup eyebrow directly above Section 1 only', () => {
    const { container } = render(<HomeSections />);
    const eyebrows = screen.getAllByText('AI Agent Setup');
    expect(eyebrows).toHaveLength(1);
    const first = container.querySelector('section');
    expect(first?.firstElementChild?.firstElementChild).toBe(eyebrows[0]);
    expect(eyebrows[0]?.nextElementSibling).toBe(
      screen.getByRole('heading', { level: 2, name: 'Start with one job' }),
    );
    expect(AI_AGENT_SETUP_LABEL).toBe('AI Agent Setup');
  });

  it('uses the locked body copy, with the offer ladder from the catalog', () => {
    expect(HOME_SECTIONS.map((section) => section.body)).toEqual([
      'Answer new inquiries, book appointments, follow up on quotes. We pick one, scope it in writing, and build it on your accounts.',
      'Your agent works on a good day. We connect it to your real systems, handle the edge cases, and write the runbook so someone owns it.',
      'It runs on your domain and your accounts. A person approves anything that sends money or messages, and you can read what the agent did yesterday.',
      'A paid Consultation on a video call ($300/hr) to scope it. A Pilot ($3,997) on one domain with one Adapter. Launch ($14,500) with up to 3 Adapters. Care ($1,997/mo) adds monitoring and incident help.',
    ]);
  });

  it('has no agency-capacity offer, phone claim, banned name, or dash', () => {
    const text = HOME_SECTIONS.map((s) => `${s.heading} ${s.body}`).join(' ');
    expect(text).not.toMatch(/agenc|overflow|capacity|deadline|answer calls|receptionist|phone/i);
    expect(text).not.toMatch(/\u2014|\u2013|\bMCP\b/);
    expect(findBannedToolNames(text)).toEqual([]);
  });
});
