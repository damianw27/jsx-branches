/** Identifies supported components in an ordered `If` branch group. */
export enum IfBranchType {
  /** Initial conditional branch. */
  When = 'when',
  /** Subsequent conditional branch. */
  ElseWhen = 'elseWhen',
  /** Final fallback branch. */
  Else = 'else',
}
