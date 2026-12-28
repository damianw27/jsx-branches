import type { ReactElement } from 'react';
import type { Else } from '@/if/else';
import type { ElseWhen } from '@/if/else-when';
import type { When } from '@/if/when';

/** React element type accepted as a child of branch-mode `If`. */
export type IfBranchElement =
  | ReactElement<Parameters<typeof When>[0], typeof When>
  | ReactElement<Parameters<typeof ElseWhen>[0], typeof ElseWhen>
  | ReactElement<Parameters<typeof Else>[0], typeof Else>;
