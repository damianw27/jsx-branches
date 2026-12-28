declare module 'react' {
  import type { ComponentChildren, VNode } from 'preact';

  export type ReactNode = ComponentChildren;
  export type ReactElement<Props = unknown, Type = unknown> = VNode<Props>;

  export const Children: {
    toArray(children: ReactNode): ReactNode[];
  };

  export function isValidElement<Props = unknown>(
    child: unknown,
  ): child is ReactElement<Props>;

  export function useMemo<Value>(
    factory: () => Value,
    dependencies: readonly unknown[],
  ): Value;
}
