import '@testing-library/jest-dom/vitest';
import { Router, RouterProvider } from '@revealui/router';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SERVICES_LEAD, ServicesPage } from '@/routes/ServicesPage';

describe('ServicesPage', () => {
  it('leads with the locked sentence and never says Stage B', () => {
    const router = new Router();
    router.registerRoutes([{ path: '/services', component: ServicesPage }]);
    window.history.pushState({}, '', '/services');
    const { container } = render(
      <RouterProvider router={router}>
        <ServicesPage />
      </RouterProvider>,
    );
    expect(SERVICES_LEAD).toBe(
      'Three paid offers for businesses hiring an AI consultant, and for teams whose own agents need an owner. You run it, or the Studio ships it with you. Book a Consultation, or see how a Pilot works.',
    );
    expect(screen.getByText(SERVICES_LEAD)).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: 'Offers' })).toBeInTheDocument();
    const eyebrow = screen.getByText('AI Agent Setup');
    expect(eyebrow.nextElementSibling).toBe(
      screen.getByRole('heading', { level: 1, name: 'Offers' }),
    );
    expect(screen.getAllByText('AI Agent Setup')).toHaveLength(1);
    const text = container.textContent ?? '';
    expect(text).not.toMatch(/done.for.you|managed|handed over on your accounts/i);
    expect(text).toContain(
      'Pilot and Launch each include setup on one domain. Each extra domain is $297.',
    );
    expect(text).not.toMatch(/Stage B|Pro Perpetual|\u2014|\u2013/);
  });
});
