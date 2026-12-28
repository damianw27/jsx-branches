import type { DefaultCaseProps } from './types/default-case-props';

/**
 * Declares fallback content for a parent `Switch`.
 *
 * @param _ Fallback children.
 * @returns `null`; parent `Switch` consumes this declaration.
 */
export const DefaultCase = (_: DefaultCaseProps): null => null;
