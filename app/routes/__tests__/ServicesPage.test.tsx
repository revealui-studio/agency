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
      'Consultation, Pilot, and Launch are three separate ways to work with RevealUI Studio. Every offer has a written scope, a published price, and a clean handover so you never depend on an agency retainer.',
    );
    expect(screen.getByText(SERVICES_LEAD)).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Fixed-price implementation on infrastructure you own.',
      }),
    ).toBeInTheDocument();
    const eyebrow = screen.getByText('Services');
    expect(eyebrow.nextElementSibling).toBe(
      screen.getByRole('heading', {
        level: 1,
        name: 'Fixed-price implementation on infrastructure you own.',
      }),
    );
    expect(screen.queryByText('AI Agent Setup')).not.toBeInTheDocument();
    const text = container.textContent ?? '';
    expect(text).not.toMatch(/done.for.you|managed|handed over on your accounts/i);
    expect(text).toContain(
      'Pilot and Launch each include setup on one domain. Each extra root domain is $297 (Owner Edition, Pilot, and Launch)',
    );
    expect(text).not.toMatch(/Stage B|Pro Perpetual|\u2014|\u2013/);
  });
});
