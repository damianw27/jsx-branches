import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { When } from '@/if/when';

describe('when.tsx', () => {
  describe('#When', () => {
    it('should provide branch content to its parent', () => {
      render(<When condition={false}>fallback branch</When>);

      expect(screen.getByText('fallback branch')).toBeTruthy();
    });
  });
});
