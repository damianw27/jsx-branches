import { describe, expect, it } from 'vitest';
import { SwitchCaseKind } from '@/switch/types/enums/switch-case-kind';
import {
  isDefaultCase,
  isNormalCase,
  isTypedCase,
} from '@/switch/types/guards/switch-case-value';

describe('switch-case-value.ts', () => {
  describe('#isNormalCase', () => {
    it('should identify exact-value cases only', () => {
      expect(
        isNormalCase({
          kind: SwitchCaseKind.Normal,
          value: 'match',
          content: 'selected',
        }),
      ).toBe(true);
      expect(
        isNormalCase({
          kind: SwitchCaseKind.Typed,
          value: (value: string): value is string => value.length > 0,
          content: (value: string) => value,
        }),
      ).toBe(false);
    });
  });

  describe('#isTypedCase', () => {
    it('should identify predicate cases only', () => {
      expect(
        isTypedCase({
          kind: SwitchCaseKind.Typed,
          value: (value: string): value is string => value.length > 0,
          content: (value: string) => value,
        }),
      ).toBe(true);
      expect(
        isTypedCase({
          kind: SwitchCaseKind.Default,
          content: 'fallback',
        }),
      ).toBe(false);
    });
  });

  describe('#isDefaultCase', () => {
    it('should identify fallback cases only', () => {
      expect(
        isDefaultCase({
          kind: SwitchCaseKind.Default,
          content: 'fallback',
        }),
      ).toBe(true);
      expect(
        isDefaultCase({
          kind: SwitchCaseKind.Normal,
          value: 'match',
          content: 'selected',
        }),
      ).toBe(false);
    });
  });
});
