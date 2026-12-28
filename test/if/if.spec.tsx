import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Else } from '@/if/else';
import { ElseWhen } from '@/if/else-when';
import { If } from '@/if/if';
import type { IfProps } from '@/if/types/if-props';
import { When } from '@/if/when';

describe('if.tsx', () => {
  describe('#If', () => {
    it('should render children only when condition is true', () => {
      const { rerender } = render(<If condition>{'visible'}</If>);

      expect(screen.getByText('visible')).toBeTruthy();

      rerender(<If condition={false}>{'hidden'}</If>);

      expect(screen.queryByText('hidden')).toBeNull();

      rerender(<If condition>{null}</If>);

      expect(screen.queryByText('visible')).toBeNull();
    });

    it('should render a defined value through its callback', () => {
      render(<If value="Ada">{(name) => <span>Hello, {name}</span>}</If>);

      expect(screen.getByText('Hello, Ada')).toBeTruthy();
    });

    it('should return null for nullish values', () => {
      const { rerender, container } = render(
        <If value={null}>{(value: string) => value}</If>,
      );

      expect(container.firstChild).toBeNull();

      rerender(<If value={undefined}>{(value: string) => value}</If>);

      expect(container.firstChild).toBeNull();
    });

    it('should reject a defined value without a render callback', () => {
      const props = {
        value: 'Ada',
        children: 'not a callback',
      } as unknown as IfProps<string>;

      expect(() => If(props)).toThrow(
        'If value mode requires a render function.',
      );
    });

    it('should render ordinary children unconditionally', () => {
      render(<If>{'always visible'}</If>);

      expect(screen.getByText('always visible')).toBeTruthy();
    });

    it('should return null when no children are supplied', () => {
      const { container } = render(<If />);

      expect(container.firstChild).toBeNull();
    });

    it('should select the first matching branch or final else', () => {
      const { rerender } = render(
        <If>
          <When condition={false}>first</When>
          <ElseWhen condition>second</ElseWhen>
          <Else>fallback</Else>
        </If>,
      );

      expect(screen.getByText('second')).toBeTruthy();

      rerender(
        <If>
          <When condition={false}>first</When>
          <ElseWhen condition={false}>second</ElseWhen>
          <Else>fallback</Else>
        </If>,
      );

      expect(screen.getByText('fallback')).toBeTruthy();
    });
  });
});
