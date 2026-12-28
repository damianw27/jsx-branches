import { SwitchCaseKind } from '@/switch/types/enums/switch-case-kind';
import type {
  DefaultCase,
  NormalCase,
  SwitchCase,
  TypedCase,
} from '@/switch/types/switch-case';

/**
 * Narrows a parsed case to exact-value variant.
 *
 * @typeParam T Switch value type.
 * @typeParam U Narrowed value type selected by a predicate.
 * @param switchCase Parsed case.
 * @returns `true` when case uses exact-value matching.
 */
export const isNormalCase = <T, U extends T>(
  switchCase: SwitchCase<T, U>,
): switchCase is NormalCase<T> => switchCase.kind === SwitchCaseKind.Normal;

/**
 * Narrows a parsed case to predicate variant.
 *
 * @typeParam T Switch value type.
 * @typeParam U Narrowed value type selected by a predicate.
 * @param switchCase Parsed case.
 * @returns `true` when case uses a type predicate.
 */
export const isTypedCase = <T, U extends T>(
  switchCase: SwitchCase<T, U>,
): switchCase is TypedCase<T, U> => switchCase.kind === SwitchCaseKind.Typed;

/**
 * Narrows a parsed case to fallback variant.
 *
 * @typeParam T Switch value type.
 * @typeParam U Narrowed value type selected by a predicate.
 * @param switchCase Parsed case.
 * @returns `true` when case is the default branch.
 */
export const isDefaultCase = <T, U extends T>(
  switchCase: SwitchCase<T, U>,
): switchCase is DefaultCase => switchCase.kind === SwitchCaseKind.Default;
