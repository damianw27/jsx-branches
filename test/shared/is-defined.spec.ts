import { describe, expect, it } from 'vitest';
import { isDefined } from '@/shared/types/guards/is-defined';

describe('is-defined.ts', () => {
  describe('#isDefined', () => {
    it('should accept defined values, including falsy values', () => {
      expect(isDefined(0)).toBe(true);
      expect(isDefined(false)).toBe(true);
      expect(isDefined('')).toBe(true);
      expect(isDefined('value')).toBe(true);
    });

    it('should reject nullish values', () => {
      expect(isDefined(null)).toBe(false);
      expect(isDefined(undefined)).toBe(false);
    });
  });
});
