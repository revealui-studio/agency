import '@testing-library/jest-dom/vitest';
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AboutPage } from '@/routes/AboutPage';

describe('AboutPage', () => {
  it('states 5+ years of retail telecom management, not ten years', () => {
    const { container } = render(<AboutPage />);
    const text = container.textContent ?? '';
    expect(text).toContain('5+ years');
    expect(text).toContain(
      'RevealUI Studio sets up AI agents for businesses and for teams whose own agents need an owner.',
    );
    expect(text).toContain('I ship RevealUI, a self-hosted AI agent runtime');
    expect(text).toContain('Consultation');
    expect(text).toContain('Pilot');
    expect(text).toContain('Launch');
    expect(text).not.toMatch(/\bHour\b/);
    expect(text).not.toMatch(/Enterprise/);
    expect(text).not.toMatch(/Working session/i);
    expect(text).not.toMatch(/ten years/i);
    expect(text).toContain(
      'Before this, 5+ years managing retail teams and operations in telecommunications, plus an event company and a stretch as a teacher. Not a first-time founder.',
    );
  });
});
