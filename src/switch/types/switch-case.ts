import type { ReactNode } from 'react';
import type { SwitchCaseKind } from '@/switch/types/enums/switch-case-kind';
import type { TypePredicate } from '@/switch/types/type-predicate';

/** Common discriminant shared by parsed switch cases. */
export interface BaseSwitchCase {
  /** Variant discriminator. */
  readonly kind: SwitchCaseKind;
}

/**
 * Parsed exact-value case.
 *
 * @typeParam T Matched value type.
 */
export interface NormalCase<T> extends BaseSwitchCase {
  readonly kind: SwitchCaseKind.Normal;
  /** Exact value compared with the switch value. */
  readonly value: T;
  /** Selected content. */
  readonly content: ReactNode | ReactNode[];
}

/**
 * Parsed type-predicate case with narrowed renderer.
 *
 * @typeParam T Switch value type.
 * @typeParam U Narrowed value type selected by the predicate.
 */
export interface TypedCase<T, U extends T = T> extends BaseSwitchCase {
  readonly kind: SwitchCaseKind.Typed;
  /** Predicate tested against the switch value. */
  readonly value: TypePredicate<T, U>;
  /** Renderer invoked with the narrowed value. */
  readonly content: (value: U) => ReactNode;
}

/** Parsed fallback case. */
export interface DefaultCase extends BaseSwitchCase {
  readonly kind: SwitchCaseKind.Default;
  /** Fallback content. */
  readonly content: ReactNode | ReactNode[];
}

/**
 * Union of parsed switch case variants.
 *
 * @typeParam T Switch value type.
 * @typeParam U Narrowed value type selected by a predicate.
 */
export type SwitchCase<T, U extends T = T> =
  | NormalCase<T>
  | TypedCase<T, U>
  | DefaultCase;
