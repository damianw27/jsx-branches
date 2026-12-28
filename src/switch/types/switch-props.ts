import type { SwitchCaseValue } from '@/switch/types/switch-case-value';
import type { SwitchChild } from '@/switch/types/switch-child';

/**
 * Props accepted by `Switch`.
 *
 * @typeParam T Switch value type.
 * @typeParam U Narrowed value type selected by a predicate.
 */
export type SwitchProps<T, U extends T = T> = {
  /** Value matched by cases or tested by predicates. */
  readonly value: SwitchCaseValue<T, U>;
  /** Ordered case elements; defaults and ordinary cases are optional at runtime. */
  readonly children: SwitchChild<T>[];
};
