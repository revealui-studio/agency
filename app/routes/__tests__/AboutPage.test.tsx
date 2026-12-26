import '@testing-library/jest-dom/vitest';
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AboutPage } from '@/routes/AboutPage';

describe('AboutPage', () => {
  it('states the founder-direct 2027 About copy', () => {
    const { container } = render(<AboutPage />);
    const text = container.textContent ?? '';
    expect(text).toContain('Work directly with the builder who wrote the runtime.');
    expect(text).toContain(
      'RevealUI Studio is run directly by Joshua Vaughn, the founder and builder of RevealUI.',
    );
    expect(text).toContain('an open, self-hosted runtime that lives on your domain and your');
    expect(text).toContain('Consultation');
    expect(text).toContain('Pilot');
    expect(text).toContain('Launch');
    expect(text).not.toMatch(/\bHour\b/);
    expect(text).not.toMatch(/Enterprise/);
    expect(text).not.toMatch(/Working session/i);
    expect(text).not.toMatch(/ten years/i);
    expect(text).toContain('One runtime, two clear ways to adopt it.');
    expect(text).toContain('Scope in writing first.');
  });
});
