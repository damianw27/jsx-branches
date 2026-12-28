import { isValidElement, type ReactNode } from 'react';
import { Else } from '@/if/else';
import { ElseWhen } from '@/if/else-when';
import { IfBranchType } from '@/if/types/enums/if-branch-type';
import { When } from '@/if/when';

/**
 * Returns supported branch component kind for a React child.
 *
 * @param child Candidate child.
 * @returns Branch kind, or `null` when child is not a supported branch.
 */
export const getIfBranchType = (child: ReactNode): IfBranchType | null => {
  if (!isValidElement(child)) {
    return null;
  }

  if (child.type === When) {
    return IfBranchType.When;
  }

  if (child.type === ElseWhen) {
    return IfBranchType.ElseWhen;
  }

  if (child.type === Else) {
    return IfBranchType.Else;
  }

  return null;
};
