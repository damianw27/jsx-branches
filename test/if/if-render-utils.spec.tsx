import { describe, expect, it } from 'vitest';
import { Else } from '@/if/else';
import { ElseWhen } from '@/if/else-when';
import { renderIfBranches } from '@/if/utils/if-render-utils';
import { When } from '@/if/when';

describe('if-render-utils.ts', () => {
  describe('#renderIfBranches', () => {
    it('should select content from the first matching branch', () => {
      const result = renderIfBranches([
        <When condition={true} key="when">
          first
        </When>,
        <ElseWhen condition={true} key="else-when">
          second
        </ElseWhen>,
        <Else key="else">fallback</Else>,
      ]);

      expect(result).toBe('first');
    });

    it('should select a matching ElseWhen when When does not match', () => {
      const result = renderIfBranches([
        <When condition={false} key="when">
          first
        </When>,
        <ElseWhen condition={true} key="else-when">
          second
        </ElseWhen>,
        <Else key="else">fallback</Else>,
      ]);

      expect(result).toBe('second');
    });

    it('should select Else when no conditional branch matches', () => {
      const result = renderIfBranches([
        <When condition={false} key="when">
          first
        </When>,
        <ElseWhen condition={false} key="else-when">
          second
        </ElseWhen>,
        <Else key="else">fallback</Else>,
      ]);

      expect(result).toBe('fallback');
    });

    it.each([
      ['missing When', <Else key="else">fallback</Else>],
      [
        'missing Else',
        <When condition={true} key="when">
          first
        </When>,
      ],
      [
        'duplicate When',
        [
          <When condition={true} key="when-1">
            first
          </When>,
          <When condition={false} key="when-2">
            second
          </When>,
          <Else key="else">fallback</Else>,
        ],
      ],
      [
        'ElseWhen before When',
        [
          <ElseWhen condition={true} key="else-when">
            second
          </ElseWhen>,
          <When condition={true} key="when">
            first
          </When>,
          <Else key="else">fallback</Else>,
        ],
      ],
      [
        'ElseWhen after Else',
        [
          <When condition={false} key="when">
            first
          </When>,
          <Else key="else">fallback</Else>,
          <ElseWhen condition={true} key="else-when">
            second
          </ElseWhen>,
        ],
      ],
      [
        'non-final Else',
        [
          <When condition={false} key="when">
            first
          </When>,
          <Else key="else-1">fallback</Else>,
          <Else key="else-2">other fallback</Else>,
        ],
      ],
      [
        'unsupported child',
        [
          <When condition={false} key="when">
            first
          </When>,
          <span key="unsupported">unsupported</span>,
          <Else key="else">fallback</Else>,
        ],
      ],
    ])('should reject invalid composition: %s', (_description, children) => {
      expect(() => renderIfBranches(children)).toThrow(Error);
    });

    it('should reject an empty branch group', () => {
      expect(() => renderIfBranches(null)).toThrow(
        'If branches require exactly one initial When and one final Else.',
      );
    });
  });
});
