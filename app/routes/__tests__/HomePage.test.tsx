import '@testing-library/jest-dom/vitest';
import { Router, RouterProvider } from '@revealui/router';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HERO_HEADLINE, HERO_PROOF, HERO_RESULT, HERO_SHOP_LINE } from '@/components/agency/Hero';
import { BUILT_ON_HEADING } from '@/components/agency/RevealFleet';
import { STUDIO_FOR_TITLE } from '@/components/agency/WhoStudioIsFor';
import { findBannedToolNames } from '@/lib/buyer-facing-names';
import { CONSULTATION_BOOK_PATH, CONTACT_EMAIL, PRODUCT_SITE_URL } from '@/lib/site';
import { HomePage } from '@/routes/HomePage';

function renderHome() {
  const router = new Router();
  router.registerRoutes([{ path: '/', component: HomePage }]);
  window.history.pushState({}, '', '/');
  return render(
    <RouterProvider router={router}>
      <HomePage />
    </RouterProvider>,
  );
}

describe('HomePage', () => {
  it('keeps one startups headline, the calculator, and the Consultation CTA', () => {
    renderHome();
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: HERO_HEADLINE,
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: STUDIO_FOR_TITLE })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'You own the domain, the accounts, and the action log.',
      }),
    ).toBeInTheDocument();
    expect(document.getElementById('who')).not.toBeNull();
    expect(document.getElementById('trust')).not.toBeNull();
    expect(document.getElementById('calculator')).not.toBeNull();
    expect(screen.getByRole('radio', { name: 'Studio implements with me' })).toBeChecked();
    expect(screen.queryByRole('link', { name: 'Book a 30-minute intro' })).not.toBeInTheDocument();
    const consultations = screen.getAllByRole('link', { name: 'Book a Consultation' });
    expect(consultations.length).toBeGreaterThanOrEqual(1);
    for (const consultation of consultations) {
      expect(consultation.getAttribute('href') ?? '').toMatch(
        new RegExp(`^${CONSULTATION_BOOK_PATH}`),
      );
    }
    expect(screen.getAllByRole('link', { name: CONTACT_EMAIL }).length).toBeGreaterThan(0);
  });

  it('shows an honest RevealFleet family highlight before the calculator', () => {
    renderHome();
    expect(screen.getByRole('heading', { level: 2, name: BUILT_ON_HEADING })).toBeInTheDocument();
    const buy = screen.getByRole('link', { name: 'Explore RevealUI on revealui.com' });
    expect(buy).toHaveAttribute('href', PRODUCT_SITE_URL);
    const fleet = screen
      .getByRole('heading', { level: 2, name: BUILT_ON_HEADING })
      .closest('section');
    const calculator = document.getElementById('calculator');
    expect(fleet).not.toBeNull();
    expect(calculator).not.toBeNull();
    expect(
      Boolean(
        fleet &&
          calculator &&
          fleet.compareDocumentPosition(calculator) & Node.DOCUMENT_POSITION_FOLLOWING,
      ),
    ).toBe(true);
  });

  it('does not show banned catalog, compliance, or proof copy', () => {
    const { container } = renderHome();
    const text = container.textContent ?? '';
    expect(text).not.toMatch(/\$25,?000/);
    expect(text).not.toMatch(/\$50,?000/);
    expect(text).not.toMatch(/8,?499/);
    expect(text).not.toMatch(/Agency Kit/i);
    expect(text).toContain('Consultation $300');
    expect(text).toContain('Pilot');
    expect(text).toContain('$3,997');
    expect(text).toContain('$2,997');
    expect(text).toContain('Pilot and Launch each include setup on one domain');
    expect(text).toContain('Each extra root domain is $297 (Owner Edition, Pilot, and Launch)');
    expect(text).not.toMatch(/\bdomain pack\b|\bstage b\b/i);
    expect(text).toContain('Launch');
    expect(text).not.toMatch(/\bHour\b/);
    expect(text).not.toMatch(/Starter Kit/i);
    expect(text).not.toMatch(/waitlist/i);
    expect(text).not.toMatch(/HIPAA/i);
    expect(text).toContain('Your runtime, your domain, your accounts.');
    expect(text).toContain('does not currently have an independent SOC 2 report');
    expect(text).not.toMatch(/We are SOC ?2 certified/i);
    expect(text).not.toMatch(/In audit/i);
    expect(text).toContain('Those reports cover the underlying providers, not RevealUI Studio.');
    expect(findBannedToolNames(text)).toEqual([]);
    expect(text).not.toMatch(/SOC2 ready/i);
    expect(text).not.toMatch(/24\/7/);
    expect(text).not.toMatch(/testimonial/i);
    expect(text).not.toMatch(/case study/i);
    expect(text).not.toMatch(/paying customer/i);
    expect(text).not.toMatch(/cal\.com/i);
    expect(text).not.toMatch(/live-or-holdback/i);
    expect(text).not.toMatch(/four tests/i);
    expect(text).not.toMatch(/signup-to-paid/i);
    expect(text).not.toMatch(/first half back/i);
    expect(text).toContain(HERO_SHOP_LINE);
    expect(text).toContain(HERO_RESULT);
    expect(text).toContain(HERO_PROOF);
    expect(text).not.toMatch(/make-good/i);
    expect(text).not.toMatch(/RevealFleet/);
    expect(text).not.toMatch(/RevForge|RevKit|RevDev|Agency Perpetual/);
    expect(text).toContain('More than one domain');
    expect(text).not.toMatch(/intro/i);
    expect(text).not.toMatch(/Google Calendar/);
    expect(text).toContain('Software licenses, including RevealUI Owner Edition');
    expect(text).not.toMatch(/proof of work/i);
    expect(text).not.toContain('\u2014');
  });
});
