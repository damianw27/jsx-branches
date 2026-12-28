import type { ReactNode } from 'react';
import { isValidElement } from 'react';
import { Case } from '@/switch/case';
import { DefaultCase } from '@/switch/default-case';
import type { CaseProps } from '@/switch/types/case-props';
import { SwitchCaseKind } from '@/switch/types/enums/switch-case-kind';
import type { SwitchCase } from '@/switch/types/switch-case';
import type { TypePredicate } from '@/switch/types/type-predicate';

/**
 * Converts a supported JSX case declaration into its internal representation.
 *
 * @typeParam T Switch value type.
 * @typeParam U Narrowed value type selected by a predicate.
 * @param children Candidate JSX child.
 * @returns Parsed exact, predicate, or default case.
 * @throws Error when child is not a valid `Case` or `DefaultCase`, or its props are malformed.
 */
export const childToCase = <T, U extends T = T>(
  children: ReactNode,
): SwitchCase<T, U> => {
  if (
    !isValidElement<CaseProps<T>>(children) ||
    (children.type !== Case && children.type !== DefaultCase)
  ) {
    throw new Error('Switch children must be Case or DefaultCase elements.');
  }

  if (children.type === DefaultCase) {
    if (
      !('children' in children.props) ||
      typeof children.props.children === 'function'
    ) {
      throw new Error('DefaultCase requires a child prop.');
    }

    return {
      kind: SwitchCaseKind.Default,
      content: children.props.children,
    };
  }

  if (!('when' in children.props)) {
    throw new Error('Case requires a when prop.');
  }

  if (
    typeof children.props.when === 'function' &&
    typeof children.props.children === 'function'
  ) {
    return {
      kind: SwitchCaseKind.Typed,
      value: children.props.when as TypePredicate<T, U>,
      content: children.props.children as (value: U) => ReactNode,
    };
  }

  if (!('children' in children.props)) {
    throw new Error('Case requires a child prop or a guarded render callback.');
  }

  return {
    kind: SwitchCaseKind.Normal,
    value: children.props.when as T,
    content: children.props.children as ReactNode,
  };
};
