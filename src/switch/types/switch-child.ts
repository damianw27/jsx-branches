import type { ReactElement } from 'react';
import type { Case } from '@/switch/case';
import type { DefaultCase } from '@/switch/default-case';
import type { CaseProps } from '@/switch/types/case-props';
import type { DefaultCaseProps } from '@/switch/types/default-case-props';

/**
 * Valid JSX child elements accepted by `Switch`.
 *
 * @typeParam T Switch value type.
 */
export type SwitchChild<T> =
  | ReactElement<CaseProps<T>, typeof Case>
  | ReactElement<DefaultCaseProps, typeof DefaultCase>;
