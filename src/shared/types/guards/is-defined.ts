/**
 * Narrows a nullable value to its defined type.
 *
 * @typeParam T Value type.
 * @param value Candidate value.
 * @returns `true` unless value is `null` or `undefined`.
 */
export const isDefined = <T>(value: T | undefined | null): value is T =>
  value !== undefined && value !== null;
