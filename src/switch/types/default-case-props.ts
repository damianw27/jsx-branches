import type { ReactNode } from 'react';

/** Required fallback content accepted by `DefaultCase`. */
export interface DefaultCaseProps {
  /** Fallback content rendered when no ordinary case matches. */
  readonly children: ReactNode;
}
