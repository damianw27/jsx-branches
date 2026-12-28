import type { ReactNode } from 'react';
import { Children, useMemo } from 'react';
import {
  isDefaultCase,
  isNormalCase,
  isTypedCase,
} from '@/switch/types/guards/switch-case-value';
import type { SwitchCase } from '@/switch/types/switch-case';
import type { SwitchProps } from '@/switch/types/switch-props';
import { childToCase } from '@/switch/utils/switch-cases-utils';

/**
 * Renders content for the first matching case, or the default branch.
 *
 * @typeParam T Switch value type.
 * @typeParam U Narrowed value type selected by a predicate.
 * @param value Value to match or test with a predicate.
 * Ordered `Case` elements and optional `DefaultCase` are supplied as children.
 * @returns Selected content, or `null` when no case matches and no default exists.
 * @throws Error when children contain unsupported elements or malformed case props.
 */
export const Switch = <T, U extends T = T>({
  value,
  children,
}: SwitchProps<T, U>): ReactNode => {
  const cases = useMemo<SwitchCase<T, U>[]>(() => {
    return Children.toArray(children).map<SwitchCase<T, U>>((child) =>
      childToCase<T, U>(child),
    );
  }, [children]);

  const currentCase = useMemo(() => {
    const matchedCase = cases.find((caseItem) => {
      if (isNormalCase(caseItem)) {
        return Object.is(caseItem.value, value);
      }

      if (isTypedCase(caseItem)) {
        return caseItem.value(value as T);
      }

      return false;
    });

    if (matchedCase !== undefined) {
      return matchedCase;
    }

    return cases.find(isDefaultCase);
  }, [cases, value]);

  if (currentCase === undefined) {
    return null;
  }

  return typeof currentCase.content === 'function'
    ? currentCase.content(value as U)
    : currentCase.content;
};
