import '@testing-library/jest-dom/vitest';
import { Router, RouterProvider } from '@revealui/router';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { FOOTER_BRAND_SUMMARY, Footer } from '@/components/Footer';
import { CONTACT_EMAIL, DOCS_URL, PRODUCT_SITE_URL, STUDIO_LEGAL_NAME } from '@/lib/site';

afterEach(cleanup);

function renderFooter() {
  const router = new Router();
  router.registerRoutes([
    { path: '/', component: () => null },
    { path: '/proof-gap', component: () => null },
    { path: '/privacy', component: () => null },
    { path: '/cookies', component: () => null },
    { path: '/terms', component: () => null },
    { path: '/blog', component: () => null },
    { path: '/services', component: () => null },
    { path: '/process', component: () => null },
  ]);
  window.history.pushState({}, '', '/');
  return render(
    <RouterProvider router={router}>
      <Footer />
    </RouterProvider>,
  );
}

describe('Footer (agency)', () => {
  it('labels the docs host as Docs and prints the email once', () => {
    const { container } = renderFooter();
    const docs = screen.getByRole('link', { name: 'Docs' });
    expect(docs).toHaveAttribute('href', DOCS_URL);
    const blog = screen.getByRole('link', { name: 'Blog' });
    expect(blog).toHaveAttribute('href', '/blog');
    expect(blog.getAttribute('href')).not.toBe(DOCS_URL);
    const checklist = screen.getByRole('link', { name: 'Proof-gap checklist' });
    expect(checklist).toHaveAttribute('href', '/proof-gap');
    expect(screen.getByRole('link', { name: 'Services' })).toHaveAttribute('href', '/services');
    expect(screen.getByRole('link', { name: 'Process' })).toHaveAttribute('href', '/process');
    expect(screen.getByRole('link', { name: 'RevealUI Software' })).toHaveAttribute(
      'href',
      PRODUCT_SITE_URL,
    );
    expect(screen.queryByRole('link', { name: /docs\.revealui\.com/i })).not.toBeInTheDocument();
    const emails = screen.getAllByRole('link', { name: CONTACT_EMAIL });
    expect(emails).toHaveLength(1);
    expect(emails[0]).toHaveAttribute('href', `mailto:${CONTACT_EMAIL}`);
    const text = container.textContent ?? '';
    // 2027 rewrite: the footer brand summary names RevealUI Studio once.
    expect(text.match(/RevealUI Studio/g) ?? []).toHaveLength(1);
    expect(text).toContain(FOOTER_BRAND_SUMMARY);
    expect(text).not.toMatch(/\bLLC\b/);
    expect(text).not.toMatch(
      /Working session|Written plan|Architecture artifact|Launch package|Fleet/i,
    );
    expect(text).not.toMatch(/SOC ?2/);
    expect(text).not.toMatch(/Fortune 500/);
  });

  it('prints the legal name once in small print', () => {
    const { container } = renderFooter();
    const text = container.textContent ?? '';
    const matches = text.match(new RegExp(STUDIO_LEGAL_NAME, 'g')) ?? [];
    expect(matches).toHaveLength(1);
    expect(text).toContain('L.L.C.');
  });
});
