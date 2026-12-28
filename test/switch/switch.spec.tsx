import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Case } from '@/switch/case';
import { DefaultCase } from '@/switch/default-case';
import { Switch } from '@/switch/switch';

describe('switch.tsx', () => {
  describe('#Switch', () => {
    it('should render content from first matching exact case', () => {
      render(
        <Switch value="match">
          <Case when="match">First match</Case>
          <Case when="match">Second match</Case>
        </Switch>,
      );

      expect(screen.getByText('First match')).toBeTruthy();
      expect(screen.queryByText('Second match')).toBeNull();
    });

    it('should render predicate content with narrowed switch value', () => {
      render(
        <Switch<string | number, string> value="narrowed">
          {[
            <Case<string | number, string>
              key="string"
              when={(candidate): candidate is string =>
                typeof candidate === 'string'
              }
            >
              {(narrowedValue) => `String: ${narrowedValue.toUpperCase()}`}
            </Case>,
          ]}
        </Switch>,
      );

      expect(screen.getByText('String: NARROWED')).toBeTruthy();
    });

    it('should render default content when no case matches', () => {
      render(
        <Switch value="unmatched">
          <Case when="matched">Matched</Case>
          <DefaultCase>Fallback</DefaultCase>
        </Switch>,
      );

      expect(screen.getByText('Fallback')).toBeTruthy();
      expect(screen.queryByText('Matched')).toBeNull();
    });

    it('should render nothing when no case or default matches', () => {
      const { container } = render(
        <Switch value="unmatched">
          {[
            <Case key="matched" when="matched">
              Matched
            </Case>,
          ]}
        </Switch>,
      );

      expect(container.innerHTML).toBe('');
    });

    it('should select a new exact case when switch value changes', () => {
      const cases = [
        <Case key="first" when="first">
          First value
        </Case>,
        <Case key="second" when="second">
          Second value
        </Case>,
      ];
      const { rerender } = render(<Switch value="first">{cases}</Switch>);

      expect(screen.getByText('First value')).toBeTruthy();

      rerender(<Switch value="second">{cases}</Switch>);

      expect(screen.getByText('Second value')).toBeTruthy();
      expect(screen.queryByText('First value')).toBeNull();
    });

    it('should use default content when predicate does not match', () => {
      render(
        <Switch<string | number> value={42}>
          <Case<string | number, string>
            when={(candidate): candidate is string =>
              typeof candidate === 'string'
            }
          >
            {(narrowedValue) => narrowedValue.toUpperCase()}
          </Case>
          <DefaultCase>Not a string</DefaultCase>
        </Switch>,
      );

      expect(screen.getByText('Not a string')).toBeTruthy();
    });
  });
});
