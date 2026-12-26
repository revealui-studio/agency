import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { GUARDRAIL_BODY, GUARDRAIL_HEADING } from '@/content/guardrail';
import {
  ADAPTER,
  CARE,
  CONSULTATION,
  CONSULTATION_DELIVERABLE,
  LAUNCH,
  PILOT,
  PUBLIC_OFFERS,
} from '@/lib/engagements';
import { CONSULTATION_BOOK_PATH, CONTACT_EMAIL } from '@/lib/site';
import { ProcessPage } from '@/routes/ProcessPage';

describe('ProcessPage path eyebrow', () => {
  it('shows AI Agent Setup once, above the Consultation, Pilot and Launch steps', () => {
    const { container } = render(<ProcessPage />);
    const eyebrows = screen.getAllByText('AI Agent Setup');
    expect(eyebrows).toHaveLength(1);
    const steps = container.querySelector(`#${CONSULTATION.id}`);
    expect(eyebrows[0]?.nextElementSibling).toBe(steps);
    expect(screen.getByRole('heading', { level: 1 }).textContent).not.toContain('AI Agent Setup');
    expect(container.textContent ?? '').not.toMatch(
      /done.for.you|managed|handed over on your accounts/i,
    );
  });
});

describe('ProcessPage', () => {
  it('walks each locked offer: what you send, what you get, how long, what next', () => {
    const { container } = render(<ProcessPage />);
    const text = container.textContent ?? '';

    expect(
      screen.getByRole('heading', { level: 1, name: 'Know what happens before the work starts.' }),
    ).toBeInTheDocument();
    expect(text).toContain(CONSULTATION.name);
    expect(text).toContain(PILOT.name);
    expect(text).toContain(LAUNCH.name);
    expect(text).toContain(CONSULTATION.price);
    expect(text).toContain(PILOT.price);
    expect(text).toContain(LAUNCH.price);

    expect(document.getElementById(CONSULTATION.id)).not.toBeNull();
    expect(document.getElementById(PILOT.id)).not.toBeNull();
    expect(document.getElementById(LAUNCH.id)).not.toBeNull();

    expect(screen.getAllByRole('heading', { name: 'What you send' })).toHaveLength(4);
    expect(screen.getAllByRole('heading', { name: 'What you get' })).toHaveLength(4);
    expect(screen.getAllByRole('heading', { name: 'How long' })).toHaveLength(4);
    expect(screen.getAllByRole('heading', { name: 'What happens next' })).toHaveLength(4);

    expect(text).toContain(CONSULTATION_DELIVERABLE);
    expect(text).toContain('Implementation and ongoing support are separate engagements');
    expect(text).toContain('RevealUI set up on one domain with 1 Adapter');
    expect(text).toContain('100% of the Pilot price credits toward Launch within 45 days');
    expect(text).toContain(CARE.price);
    expect(document.getElementById(CARE.id)).not.toBeNull();
    expect(text).toContain('Architecture work');
    expect(text).toContain('You own and run the setup.');
    expect(text).toContain('Half paid to start, half paid on delivery.');
  });

  it('keeps the 30-minute intro off the page and keeps the email and Consultation link', () => {
    const { container } = render(<ProcessPage />);
    expect(screen.queryByRole('link', { name: 'Book a 30-minute intro' })).not.toBeInTheDocument();
    expect(container.textContent ?? '').not.toMatch(/30-minute intro/i);
    expect(screen.getAllByRole('link', { name: CONTACT_EMAIL }).length).toBeGreaterThan(0);
    expect(screen.getByRole('link', { name: 'Book a Consultation' })).toHaveAttribute(
      'href',
      CONSULTATION_BOOK_PATH,
    );
  });

  it('does not invent proof, retired SKUs, or booking hosts', () => {
    const { container } = render(<ProcessPage />);
    const text = container.textContent ?? '';
    expect(text).not.toMatch(/cal\.com/i);
    expect(text).not.toMatch(/testimonial/i);
    expect(text).not.toMatch(/case study/i);
    expect(text).not.toMatch(/paying customer/i);
    expect(text).not.toMatch(/Fleet Stamp|RevForge|Custom Build|AI Integration/i);
    expect(text).not.toMatch(/Enterprise/i);
    expect(text).not.toMatch(/hosted.?VM/i);
    expect(text).not.toMatch(/written plan/i);
    expect(text).not.toMatch(/\bdemo\b/i);
    expect(text).not.toMatch(/\bSpec\b/);
    expect(text).not.toMatch(/live-or-holdback/i);
    expect(text).not.toMatch(/four tests/i);
    expect(text).not.toMatch(/signup-to-paid/i);
    expect(text).not.toMatch(/first half back/i);
    expect(text).not.toMatch(/keep the stack/i);
    expect(text).not.toMatch(/make-good/i);
    expect(text).toContain('Half paid to start, half paid on delivery.');
    expect(text).not.toMatch(/\$25,?000|\$50,?000/);
    expect(text).not.toMatch(/limited (spots|time)|act now|discount|sale ends/i);
  });

  it('mentions Guardrail as a scoping beat, not a fourth priced offer', () => {
    const { container } = render(<ProcessPage />);
    const text = container.textContent ?? '';

    expect(PUBLIC_OFFERS).toHaveLength(3);
    expect(
      screen.getByRole('heading', { level: 1, name: 'Know what happens before the work starts.' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: GUARDRAIL_HEADING })).toBeInTheDocument();
    expect(text).toContain(GUARDRAIL_BODY);
    expect(text).toContain(
      'During Pilot or Launch scoping, we review which concrete checks and human approval gates',
    );
    expect(text).toContain(ADAPTER.price);
    expect(text).toContain('never sold alone');
    expect(text).toContain('illustrative rather than automatic controls');
    expect(document.getElementById('guardrail-agent')).not.toBeNull();

    expect(text).not.toMatch(/\$3,?500/);
    expect(text).not.toMatch(/RevDev|RevForge/i);
    expect(text).not.toMatch(/SOC ?2 certified/i);
    expect(text).not.toMatch(/Maryville shop/i);
    expect(container.querySelectorAll('article')).toHaveLength(4);
    expect(text).not.toMatch(/Guardrail agent \(template\)\. \$/);
  });
});
