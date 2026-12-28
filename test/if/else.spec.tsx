import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Else } from '@/if/else';

describe('else.tsx', () => {
  describe('#Else', () => {
    it('should provide fallback content to its parent', () => {
      render(<Else>fallback branch</Else>);

      expect(screen.getByText('fallback branch')).toBeTruthy();
    });
  });
});
