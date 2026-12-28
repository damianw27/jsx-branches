import type { ReactNode } from 'react';

/** Props accepted by {@link When}. */
export interface WhenProps {
  condition: boolean;
  children: ReactNode | ReactNode[];
}

/**
 * Renders the initial conditional branch inside an ordered {@link If} group.
 *
 * The `condition` prop controls selection; `children` supplies branch content.
 *
 * @returns Branch content for selection by the parent `If`.
 */
export const When = ({ children }: WhenProps): ReactNode => children;
