import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Case } from '@/switch/case';
import { DefaultCase } from '@/switch/default-case';
import { Switch } from '@/switch/switch';

describe('default-case.tsx', () => {
  describe('#DefaultCase', () => {
    it('should render fallback content when no case matches', () => {
      expect(DefaultCase({ children: 'fallback content' })).toBeNull();

      render(
        <Switch value="unmatched">
          <Case when="matched">matched</Case>
          <DefaultCase>fallback content</DefaultCase>
        </Switch>,
      );

      expect(screen.getByText('fallback content').textContent).toBe(
        'fallback content',
      );
    });
  });
});
