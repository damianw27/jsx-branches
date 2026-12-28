import type { TypePredicate } from '@/switch/types/type-predicate';

/**
 * Value accepted by a `Switch`: ordinary value or type predicate.
 *
 * @typeParam T Switch value type.
 * @typeParam U Narrowed value type selected by a predicate.
 */
export type SwitchCaseValue<T, U extends T = T> =
  | TypePredicate<T, U>
  | T
  | 'default';
