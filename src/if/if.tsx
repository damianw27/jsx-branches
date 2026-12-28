import type { ReactNode } from 'react';
import { Children } from 'react';
import type { IfProps } from '@/if/types/if-props';
import { getIfBranchType } from '@/if/utils/if-branch-type-utils';
import { renderIfBranches } from '@/if/utils/if-render-utils';

/**
 * Conditionally renders children, renders a defined value, or selects ordered branches.
 *
 * @typeParam Value Value type accepted by value mode.
 * @param props Condition, value-renderer, or branch-group props.
 * @returns Selected content, or `null` for a false condition or nullish value.
 * @throws Error when value mode does not receive a render callback.
 */
export const If = <Value,>(props: IfProps<Value>): ReactNode => {
  if ('condition' in props && typeof props.condition === 'boolean') {
    return props.condition ? (props.children ?? null) : null;
  }

  if ('value' in props) {
    if (props.value == null) {
      return null;
    }

    if (typeof props.children !== 'function') {
      throw new Error('If value mode requires a render function.');
    }

    return props.children(props.value);
  }

  const { children } = props;

  const branches = Children.toArray(children);

  const hasBranches = branches.some(
    (branch) => getIfBranchType(branch) !== null,
  );

  return hasBranches ? renderIfBranches(children) : (children ?? null);
};
