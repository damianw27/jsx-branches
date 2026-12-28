import { Children, isValidElement, type ReactNode } from 'react';
import { IfBranchType } from '@/if/types/enums/if-branch-type';
import type { IfBranchElement } from '@/if/types/if-branch-element';
import { getIfBranchType } from '@/if/utils/if-branch-type-utils';

/**
 * Validates and selects content from an ordered `If` branch group.
 *
 * @param children Candidate branch children.
 * @returns First matching branch content, otherwise final `Else` content.
 * @throws Error for invalid branch order, missing branches, or unsupported children.
 */
export const renderIfBranches = (children: ReactNode): ReactNode => {
  const branches = Children.toArray(children);
  let hasWhen = false;
  let hasElse = false;

  for (const [index, branch] of branches.entries()) {
    const branchType = getIfBranchType(branch);

    if (branchType === IfBranchType.When) {
      if (hasWhen || hasElse) {
        throw new Error('If branches require exactly one initial When.');
      }

      hasWhen = true;
      continue;
    }

    if (branchType === IfBranchType.ElseWhen) {
      if (!hasWhen || hasElse) {
        throw new Error(
          'If branches require When before ElseWhen and cannot follow Else.',
        );
      }

      continue;
    }

    if (branchType === IfBranchType.Else) {
      if (!hasWhen || hasElse || index !== branches.length - 1) {
        throw new Error('If branches allow one final Else, after When.');
      }

      hasElse = true;
      continue;
    }

    throw new Error(
      'If branch composition accepts only When, ElseWhen, and Else components.',
    );
  }

  if (!hasWhen || !hasElse) {
    throw new Error(
      'If branches require exactly one initial When and one final Else.',
    );
  }

  const matchingBranch = branches.find((branch) => {
    const branchType = getIfBranchType(branch);

    if (
      branchType === IfBranchType.When ||
      branchType === IfBranchType.ElseWhen
    ) {
      const branchProps = (branch as IfBranchElement).props;

      return 'condition' in branchProps && branchProps.condition;
    }

    return false;
  });

  if (matchingBranch && isValidElement(matchingBranch)) {
    return (matchingBranch as IfBranchElement).props.children;
  }

  return (branches[branches.length - 1] as IfBranchElement).props.children;
};
