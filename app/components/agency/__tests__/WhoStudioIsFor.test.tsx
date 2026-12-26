import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
  STUDIO_FOR_GOOD_FIT,
  STUDIO_FOR_GOOD_FIT_LABEL,
  STUDIO_FOR_NOT_FIT,
  STUDIO_FOR_NOT_FIT_LABEL,
  STUDIO_FOR_TITLE,
  WhoStudioIsFor,
} from '@/components/agency/WhoStudioIsFor';
import { findBannedToolNames } from '@/lib/buyer-facing-names';

describe('WhoStudioIsFor', () => {
  it('splits good fit and not a fit', () => {
    const { container } = render(<WhoStudioIsFor />);
    expect(screen.getByRole('heading', { level: 2, name: STUDIO_FOR_TITLE })).toBeInTheDocument();
    expect(document.getElementById('who')).not.toBeNull();
    expect(screen.getByText(STUDIO_FOR_GOOD_FIT_LABEL)).toBeInTheDocument();
    expect(screen.getByText(STUDIO_FOR_NOT_FIT_LABEL)).toBeInTheDocument();
    for (const beat of [...STUDIO_FOR_GOOD_FIT, ...STUDIO_FOR_NOT_FIT]) {
      expect(screen.getByText(beat)).toBeInTheDocument();
    }
    expect(STUDIO_FOR_GOOD_FIT).toHaveLength(3);
    expect(STUDIO_FOR_NOT_FIT).toHaveLength(3);
    const text = container.textContent ?? '';
    expect(text).not.toContain('\u2014');
    expect(text).not.toMatch(/SOC ?2 certified|SOC2 ready|\baudited\b|SOC 2 compliant/i);
    expect(text).not.toMatch(/Fortune 500/);
    expect(text).not.toMatch(/Maryville|RevDev|RevForge|RevKit/i);
    expect(findBannedToolNames(text)).toEqual([]);
    expect(text).not.toMatch(/high-stakes|regulated|mission-driven/i);
  });
});
