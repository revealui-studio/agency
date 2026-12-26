import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BUILT_ON_HEADING, RevealFleet } from '@/components/agency/RevealFleet';
import { CONSULTATION, LAUNCH, PILOT } from '@/lib/engagements';
import { PRODUCT_SITE_URL } from '@/lib/site';

describe('RevealFleet', () => {
  it('names RevealUI and links to the product site', () => {
    render(<RevealFleet />);
    expect(screen.getByRole('heading', { level: 2, name: BUILT_ON_HEADING })).toBeInTheDocument();
    expect(screen.getByText(/self-hosted AI agent runtime/)).toBeInTheDocument();
    const product = screen.getByRole('link', { name: 'Explore RevealUI on revealui.com' });
    expect(product).toHaveAttribute('href', PRODUCT_SITE_URL);
  });

  it('keeps studio offers on this page and does not dump the product catalog', () => {
    const { container } = render(<RevealFleet />);
    const text = container.textContent ?? '';
    expect(text).toContain(CONSULTATION.name);
    expect(text).not.toContain(CONSULTATION.price);
    expect(text).toContain(PILOT.name);
    expect(text).not.toContain(PILOT.price);
    expect(text).toContain(LAUNCH.name);
    expect(text).toContain('Software licenses, including RevealUI Owner Edition');
    expect(text).not.toMatch(/\$49/);
    expect(text).not.toMatch(/\$99/);
    expect(text).not.toMatch(/Pro Perpetual/);
    expect(text).not.toMatch(/Enterprise by inquiry/);
    expect(text).not.toMatch(/RevVault/);
  });

  it('does not sell parked SKUs or use the RevealFleet nickname', () => {
    const { container } = render(<RevealFleet />);
    const text = container.textContent ?? '';
    expect(text).not.toContain('\u2014');
    expect(text).not.toMatch(/RevealFleet/);
    expect(text).not.toMatch(/written plan/i);
    expect(text).not.toMatch(/\bSpec\b/);
    expect(text).not.toMatch(/RevForge|RevKit|RevDev|Agency Perpetual/);
    expect(text).not.toMatch(/\$25,?000|8,?499/);
    expect(text).not.toMatch(/live-or-holdback|0\.2\.12/);
    expect(text).not.toMatch(/Architecture Review/);
    expect(text).not.toMatch(/Knowledge Graph \$/);
  });
});
