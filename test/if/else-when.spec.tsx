import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ElseWhen } from '@/if/else-when';

describe('else-when.tsx', () => {
  describe('#ElseWhen', () => {
    it('should render children when condition is true', () => {
      const { getByText } = render(
        <ElseWhen condition={true}>branch</ElseWhen>,
      );

      expect(getByText('branch')).toBeTruthy();
    });

    it('should pass children through when condition is false', () => {
      const { getByText } = render(
        <ElseWhen condition={false}>fallback branch</ElseWhen>,
      );

      expect(getByText('fallback branch')).toBeTruthy();
    });
  });
});
