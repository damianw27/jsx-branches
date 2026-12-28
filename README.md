# jsx-branches

[![npm version](https://img.shields.io/npm/v/jsx-branches)](https://www.npmjs.com/package/jsx-branches)
![Test coverage](./resources/coverage-badge.svg)

Typed conditional rendering components for React.

```sh
npm install jsx-branches
```

```sh
pnpm add jsx-branches
```

```sh
yarn add jsx-branches
```

```tsx
import {
  Case,
  DefaultCase,
  Else,
  ElseWhen,
  If,
  Switch,
  When,
} from 'jsx-branches';
```

For Preact, import the same components from `jsx-branches/preact`:

```tsx
import { If, When, Else, Switch, Case, DefaultCase } from 'jsx-branches/preact';
```

## `If`

### Boolean condition

`condition` and `value` are mutually exclusive. In condition mode, `If` renders
its children when `condition` is `true`, and renders nothing when false.

```tsx
<If condition={isReady}>
  <p>Ready</p>
</If>;
```

### Nullable value

When `value` is `null` or `undefined`, `If` renders nothing. For a defined value,
`render` receives the value with nullish types removed.

```tsx
<If value={user}>{(definedUser) => <p>{definedUser.name}</p>}</If>;
```

### Unconditional children

Without `condition` or `value`, ordinary children render unconditionally.

```tsx
<If>
  <p>Always visible</p>
</If>;
```

### Ordered branches

Branch mode requires exactly one initial `When`, zero or more `ElseWhen`
branches, and exactly one final `Else`. Conditions are booleans. The first true
branch renders; `Else` renders when none match.

```tsx
<If>
  <When condition={isLoading}>
    <p>Loading</p>
  </When>
  <ElseWhen condition={hasError}>
    <p>Could not load</p>
  </ElseWhen>
  <Else>
    <p>Content loaded</p>
  </Else>
</If>;
```

Do not mix branch components with ordinary children, omit `When` or `Else`, put
`Else` before the end, or repeat `When`/`Else`. Invalid branch compositions throw
an `Error` when rendered.

## `Switch`

`Switch` accepts ordered `Case` children and optional `DefaultCase` fallback
children. Ordinary cases compare `when` values with `Object.is`; only the first
matching case renders. If multiple defaults are supplied, first one is used.

```tsx
<Switch value={status}>
  <Case when="ready">
    <p>Ready</p>
  </Case>
  <Case when="pending">
    <p>Loading</p>
  </Case>
  <DefaultCase>
    <p>Unknown status</p>
  </DefaultCase>
</Switch>;
```

A predicate `when` narrows the value passed to its child-render callback:

```tsx
<Switch value={result}>
  <Case
    when={(value): value is { message: string } =>
      typeof value === 'object' && value !== null && 'message' in value
    }
  >
    {(matched) => <p>{matched.message}</p>}
  </Case>
  <DefaultCase>
    <p>No message</p>
  </DefaultCase>
</Switch>;
```

`DefaultCase` is optional. Without a matching case or default, `Switch` renders
nothing. Use only `Case` and `DefaultCase` children; invalid children or
malformed case props throw an `Error` when rendered.

The Preact TypeScript entry checks props on each JSX tag, but its static parent
child type cannot distinguish a foreign JSX tag with the same props. Runtime
identity validation still rejects foreign children.

Generate API reference with `npm run docs`; output goes to `docs/api`.
