import '@testing-library/jest-dom/vitest';
import { Router, RouterProvider } from '@revealui/router';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { RootLayout } from '@/layouts/RootLayout';
import { CONSULTATION_BOOK_PATH } from '@/lib/site';

afterEach(cleanup);

function renderAt(path: string) {
  const router = new Router();
  router.registerRoutes([
    { path: '/', component: () => null },
    { path: '/consultation/book', component: () => null },
    { path: '/consultation/book/success', component: () => null },
    { path: '/consultation/book/cancel', component: () => null },
    { path: '/process', component: () => null },
  ]);
  window.history.pushState({}, '', path);
  return render(
    <RouterProvider router={router}>
      <RootLayout>
        <p>Page body</p>
      </RootLayout>
    </RouterProvider>,
  );
}

describe('consultation book chrome', () => {
  it('keeps the marketing Consultation CTA on the rest of the site', () => {
    renderAt('/');
    expect(screen.getByRole('link', { name: 'Book a Consultation' })).toHaveAttribute(
      'href',
      CONSULTATION_BOOK_PATH,
    );
    expect(screen.queryByRole('link', { name: 'Book a 30-minute intro' })).not.toBeInTheDocument();
    const processLinks = screen.getAllByRole('link', { name: 'Process' });
    expect(processLinks.length).toBeGreaterThanOrEqual(1);
    for (const link of processLinks) expect(link).toHaveAttribute('href', '/process');
    const servicesLinks = screen.getAllByRole('link', { name: 'Services' });
    expect(servicesLinks.length).toBeGreaterThanOrEqual(1);
    for (const link of servicesLinks) expect(link).toHaveAttribute('href', '/services');
    expect(screen.queryByText('Consultation')).not.toBeInTheDocument();
  });

  it('uses a slim Studio header on book, success, and cancel', () => {
    for (const path of [
      '/consultation/book',
      '/consultation/book/success',
      '/consultation/book/cancel',
    ]) {
      cleanup();
      renderAt(path);
      expect(screen.getByText('RevealUI Studio')).toBeInTheDocument();
      expect(screen.getByText('Consultation')).toBeInTheDocument();
      expect(
        screen.queryByRole('link', { name: 'Book a 30-minute intro' }),
      ).not.toBeInTheDocument();
      expect(screen.queryByRole('link', { name: 'Quote' })).not.toBeInTheDocument();
      const header = document.querySelector('header');
      expect(header).not.toBeNull();
      expect(
        Array.from(header?.querySelectorAll('a') ?? []).map((a) => a.textContent),
      ).not.toContain('Process');
      expect(screen.getByRole('link', { name: 'Back to Process' })).toHaveAttribute(
        'href',
        '/process',
      );
      expect(
        Array.from(header?.querySelectorAll('a') ?? []).map((a) => a.textContent),
      ).not.toContain('Services');
      const home = screen.getByRole('link', { name: /RevealUI Studio/i });
      expect(home).toHaveAttribute('href', '/');
      expect(home.querySelector('img')).toHaveAttribute('src', '/revealui-mark.svg');
      expect(home.querySelector('img')).toHaveAttribute('width', '32');
    }
  });
});
