import { createElement } from 'react';
import { describe, expect, it } from 'vitest';
import { Case } from '@/switch/case';
import { DefaultCase } from '@/switch/default-case';
import { SwitchCaseKind } from '@/switch/types/enums/switch-case-kind';
import { childToCase } from '@/switch/utils/switch-cases-utils';

describe('switch-cases-utils.ts', () => {
  describe('#childToCase', () => {
    it('should parse an exact-value case', () => {
      expect(childToCase(<Case when="selected">content</Case>)).toEqual({
        kind: SwitchCaseKind.Normal,
        value: 'selected',
        content: 'content',
      });
    });

    it('should parse a predicate case with its narrowed renderer', () => {
      const predicate = (value: string): value is string => value.length > 0;
      const renderer = (value: string): string => value.toUpperCase();

      expect(childToCase(<Case when={predicate}>{renderer}</Case>)).toEqual({
        kind: SwitchCaseKind.Typed,
        value: predicate,
        content: renderer,
      });
    });

    it('should parse a default case', () => {
      expect(childToCase(<DefaultCase>fallback</DefaultCase>)).toEqual({
        kind: SwitchCaseKind.Default,
        content: 'fallback',
      });
    });

    it('should reject children that are not supported case elements', () => {
      expect(() => childToCase('not a case')).toThrow(
        'Switch children must be Case or DefaultCase elements.',
      );
      expect(() => childToCase(<div>not a case</div>)).toThrow(
        'Switch children must be Case or DefaultCase elements.',
      );
    });

    it('should reject a default case without a child', () => {
      const child = Reflect.apply(createElement, null, [DefaultCase, null]);

      expect(() => childToCase(child)).toThrow(
        'DefaultCase requires a child prop.',
      );
    });

    it('should reject a default case with a render function', () => {
      expect(() =>
        childToCase(
          Reflect.apply(createElement, null, [
            DefaultCase,
            null,
            (): string => 'not allowed',
          ]),
        ),
      ).toThrow('DefaultCase requires a child prop.');
    });

    it('should reject a case without a match value', () => {
      const child = Reflect.apply(createElement, null, [Case, null, 'content']);

      expect(() => childToCase(child)).toThrow('Case requires a when prop.');
    });

    it('should reject a case with no content', () => {
      expect(() =>
        childToCase(
          Reflect.apply(createElement, null, [Case, { when: 'selected' }]),
        ),
      ).toThrow('Case requires a child prop or a guarded render callback.');
    });
  });
});
