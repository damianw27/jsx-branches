import type { CaseProps } from './types/case-props';

/**
 * Declares a matching branch for a parent `Switch`.
 *
 * @typeParam T Switch value type.
 * @typeParam U Narrowed value type selected by a predicate.
 * @param _ Exact-match value and content, or type predicate and renderer.
 * @returns `null`; parent `Switch` consumes this declaration.
 */
export const Case = <T, U extends T = T>(_: CaseProps<T, U>): null => null;
