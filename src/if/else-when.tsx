import type { ReactNode } from 'react';

/** Props accepted by {@link ElseWhen}. */
export interface ElseWhenProps {
  condition: boolean;
  children: ReactNode | ReactNode[];
}

/**
 * Renders a subsequent conditional branch inside an ordered {@link If} group.
 *
 * The `condition` prop controls selection; `children` supplies branch content.
 *
 * @returns Branch content for selection by the parent `If`.
 */
export const ElseWhen = ({ children }: ElseWhenProps): ReactNode => children;
