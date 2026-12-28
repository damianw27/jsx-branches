import { createElement } from 'react';
import { describe, expect, it } from 'vitest';
import { Else } from '@/if/else';
import { ElseWhen } from '@/if/else-when';
import { IfBranchType } from '@/if/types/enums/if-branch-type';
import { getIfBranchType } from '@/if/utils/if-branch-type-utils';
import { When } from '@/if/when';

describe('if-branch-type-utils.ts', () => {
  describe('#getIfBranchType', () => {
    it('should identify When branch elements', () => {
      expect(getIfBranchType(<When condition>when</When>)).toBe(
        IfBranchType.When,
      );
    });

    it('should identify ElseWhen branch elements', () => {
      expect(
        getIfBranchType(<ElseWhen condition={false}>else when</ElseWhen>),
      ).toBe(IfBranchType.ElseWhen);
    });

    it('should identify Else branch elements', () => {
      expect(getIfBranchType(createElement(Else, null, 'else'))).toBe(
        IfBranchType.Else,
      );
    });

    it('should reject non-element children', () => {
      expect(getIfBranchType('plain text')).toBeNull();
      expect(getIfBranchType(null)).toBeNull();
    });

    it('should reject elements that are not If branches', () => {
      expect(getIfBranchType(createElement('span', null, 'other'))).toBeNull();
    });
  });
});
