import { describe, expect, it } from 'vitest';
import { Case } from '@/switch/case';

describe('case.tsx', () => {
  describe('#Case', () => {
    it('should remain a declaration instead of rendering outside Switch', () => {
      expect(Case({ when: 'selected', children: 'case content' })).toBeNull();
    });
  });
});
