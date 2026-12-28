import type { ReactNode } from 'react';

/** Props accepted by {@link Else}. */
export interface ElseProps {
  children: ReactNode | ReactNode[];
}

/**
 * Renders the final fallback branch in an ordered {@link If} branch group.
 *
 * @param children Fallback content.
 * @returns Fallback content for selection by the parent `If`.
 */
export const Else = ({ children }: ElseProps): ReactNode => children;
