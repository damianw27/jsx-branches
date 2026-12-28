import type { ReactNode } from 'react';

/** Props for boolean condition mode. */
export interface IfConditionProps {
  /** Whether to render `children`. */
  condition: boolean;
  /** Content rendered when `condition` is true. */
  children: ReactNode | ReactNode[];
}

/**
 * Props for nullish value mode; callback receives non-nullish `Value`.
 *
 * @typeParam Value Defined value type.
 */
export interface IfValueProps<Value> {
  /** Nullable value used to decide whether to invoke the callback child. */
  value: Value | null | undefined;
  /** Callback invoked with `value` when it is defined. */
  children: (value: Value) => ReactNode;
}

/** Props for unconditional children or ordered branch mode. */
export interface IfChildrenProps {
  /** Content rendered unconditionally or interpreted as ordered branches. */
  children?: ReactNode;
}

/**
 * Mutually exclusive public prop shapes supported by `If`.
 *
 * @typeParam Value Defined value type for value mode.
 */
export type IfProps<Value = never> =
  | IfConditionProps
  | IfValueProps<Value>
  | IfChildrenProps;
