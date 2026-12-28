/** Discriminants identifying parsed switch case variants. */
export enum SwitchCaseKind {
  /** Exact-value case. */
  Normal = 'normal',
  /** Type-predicate case. */
  Typed = 'typed',
  /** Fallback case. */
  Default = 'default',
}
