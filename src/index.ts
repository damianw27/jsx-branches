/** Renders children when its condition is true, for a defined value, or as ordered branches. */
export type { ReactElement, ReactNode } from 'react';
export { Else, type ElseProps } from '@/if/else';
/** Subsequent conditional branch in an {@link If} branch group. */
export { ElseWhen, type ElseWhenProps } from '@/if/else-when';
/** Renders content conditionally or selects an ordered branch. */
export { If } from '@/if/if';
export type {
  IfChildrenProps,
  IfConditionProps,
  IfProps,
  IfValueProps,
} from '@/if/types/if-props';
export type { WhenProps } from '@/if/when';
/** Initial or subsequent condition branch used inside {@link If}. */
export { When } from '@/if/when';
/** Matches an exact value or type predicate inside {@link Switch}. */
export { Case } from '@/switch/case';
/** Fallback branch for {@link Switch}. */
export { DefaultCase } from '@/switch/default-case';
/** Selects first matching {@link Case} or {@link DefaultCase}. */
export { Switch } from '@/switch/switch';
export type {
  CaseProps,
  NormalCaseProps,
  TypedCaseProps,
} from '@/switch/types/case-props';
export type { DefaultCaseProps } from '@/switch/types/default-case-props';
export type { SwitchCaseValue } from '@/switch/types/switch-case-value';
export type { SwitchChild } from '@/switch/types/switch-child';
export type { SwitchProps } from '@/switch/types/switch-props';
export type { TypePredicate } from '@/switch/types/type-predicate';
