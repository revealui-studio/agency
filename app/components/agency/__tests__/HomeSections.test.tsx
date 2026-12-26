import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HOME_SECTIONS, HomeSections } from '@/components/agency/HomeSections';
import { AI_AGENT_SETUP_LABEL } from '@/content/ai-agent-setup';
import { findBannedToolNames } from '@/lib/buyer-facing-names';

describe('HomeSections', () => {
  it('renders the three 2027 sections in order', () => {
    render(<HomeSections />);
    const headings = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent);
    expect(headings).toEqual([
      'Start with one job that actually matters.',
      'Built a prototype yourself? We take it to production.',
      'You own the domain, the accounts, and the action log.',
    ]);
  });

  it('puts the AI Agent Setup eyebrow directly above Section 1 only', () => {
    const { container } = render(<HomeSections />);
    const eyebrows = screen.getAllByText('AI Agent Setup');
    expect(eyebrows).toHaveLength(1);
    const first = container.querySelector('section');
    expect(first?.firstElementChild?.firstElementChild).toBe(eyebrows[0]);
    expect(eyebrows[0]?.nextElementSibling).toBe(
      screen.getByRole('heading', {
        level: 2,
        name: 'Start with one job that actually matters.',
      }),
    );
    expect(AI_AGENT_SETUP_LABEL).toBe('AI Agent Setup');
  });

  it('uses the locked 2027 body copy', () => {
    expect(HOME_SECTIONS.map((section) => section.body)).toEqual([
      'Answer new inquiries, book appointments, or follow up on open quotes. Most teams stall when they try to automate ten workflows at once without clear permissions. We pick one concrete job, define where a human approves sends or payments, and build it directly inside your existing accounts.',
      'An agent that works in a local demo is only half the work. Production requires scoped credentials, clean error handling, approval boundaries, and a clear record of what ran yesterday. We connect your agent to your real systems, close the edge cases, and write the runbook so your team owns it cleanly.',
      'Nothing is trapped inside a shared agency platform or a rented chatbot wrapper. Your runtime lives on your domain and your infrastructure. A person approves anything that sends money or messages, and you can inspect what your agent did at any time. When the engagement ends, you keep the code, the runbook, and the keys.',
    ]);
  });

  it('has no agency-capacity offer, phone claim, banned name, or dash', () => {
    const text = HOME_SECTIONS.map((s) => `${s.heading} ${s.body}`).join(' ');
    expect(text).not.toMatch(/overflow|capacity|deadline|answer calls|receptionist|phone/i);
    expect(text).not.toMatch(/\u2014|\u2013|\bMCP\b/);
    expect(findBannedToolNames(text)).toEqual([]);
  });
});
