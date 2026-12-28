/**
 * Type guard used to select and narrow a `Switch` value.
 *
 * @typeParam T Switch value type.
 * @typeParam U Subtype selected by the predicate.
 * @param value Candidate switch value.
 * @returns `true` when `value` belongs to `U`.
 */
export type TypePredicate<T, U extends T> = (value: T) => value is U;
