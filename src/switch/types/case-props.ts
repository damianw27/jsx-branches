import type { ReactNode } from 'react';
import type { TypePredicate } from '@/switch/types/type-predicate';

/** Props for an exact-value `Case`, compared with `Object.is`. */
export interface NormalCaseProps<T> {
  /** Value matched using `Object.is`. */
  readonly when: T;
  /** Content rendered when this case matches. */
  readonly children: ReactNode;
}

/** Props for a predicate-based `Case`; callback receives narrowed value. */
export interface TypedCaseProps<T, U extends T = T> {
  /** Predicate that narrows the switch value to `U`. */
  when: TypePredicate<T, U>;
  /** Callback rendered with the narrowed value when predicate returns true. */
  children: (value: U) => ReactNode;
}

/**
 * Public prop shapes supported by `Case`.
 *
 * @typeParam T Switch value type.
 * @typeParam U Narrowed value type selected by a predicate.
 */
export type CaseProps<T, U extends T = T> =
  | NormalCaseProps<T>
  | TypedCaseProps<T, U>;
