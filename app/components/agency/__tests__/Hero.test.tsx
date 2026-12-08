import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
  HERO_BENEFIT_LINE,
  HERO_HEADLINE,
  HERO_MENU,
  HERO_PRIMARY_CTA,
  HERO_RESULT,
  HERO_SECONDARY_CTA,
  HERO_SECONDARY_CTA_HREF,
  HERO_SHOP_LINE,
  Hero,
} from '@/components/agency/Hero';
import { CONSULTATION_BOOK_PATH } from '@/lib/site';

const INTRO_NAME = 'Book a 30-minute intro';

describe('Studio hero', () => {
  it('explains implementation and displays the public offer menu', () => {
    const { container } = render(<Hero />);
    expect(screen.getByRole('heading', { level: 1, name: HERO_HEADLINE })).toBeInTheDocument();
    expect(screen.getByText(HERO_BENEFIT_LINE)).toBeInTheDocument();
    expect(screen.getByText(HERO_SHOP_LINE)).toBeInTheDocument();
    expect(screen.getByText(HERO_RESULT)).toBeInTheDocument();
    expect(screen.queryByText(HERO_MENU)).not.toBeInTheDocument();
    expect(container).not.toHaveTextContent(/Proof Sprint|Powerful \+ safe|PROOF|\u2014|\u2013/);
    expect(HERO_HEADLINE).toBe(
      'AI agents that answer, book and follow up for your business, set up on your own domain.',
    );
  });

  it('links the intro and quote to their supported destinations', () => {
    render(<Hero />);
    expect(screen.getByRole('link', { name: HERO_PRIMARY_CTA })).toHaveAttribute(
      'href',
      CONSULTATION_BOOK_PATH,
    );
    expect(screen.getByRole('link', { name: HERO_SECONDARY_CTA })).toHaveAttribute(
      'href',
      HERO_SECONDARY_CTA_HREF,
    );
    expect(screen.queryByRole('link', { name: /free/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: INTRO_NAME })).not.toBeInTheDocument();
  });

  it('labels the sample receipt and shows paid Consultation before delivered notes', () => {
    render(<Hero />);
    const receipt = screen.getByRole('region', { name: 'An example engagement record' });
    expect(receipt).toHaveTextContent('paid');
    expect(receipt).toHaveTextContent('session notes');
    expect(
      screen.getByText('Illustration only. These are example events, not a customer engagement.'),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'How we work →' })).toHaveAttribute('href', '/process');
  });
});
