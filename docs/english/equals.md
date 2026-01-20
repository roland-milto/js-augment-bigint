# bigIntEquals / strictBigIntEquals

Checks if two `bigint` values are exactly equal.

## Use Case

These functions are used for the precise comparison of large integers. Since `bigint` and `number` should not be mixed or compared directly in JavaScript (to avoid precision loss), these guards ensure that the comparison is type-safe.

**Advantage of these functions:**
They provide a clean encapsulation of the identity comparison (`===`) and integrate an explicit type check for `bigint`. This prevents errors caused by comparing different numeric types.
- bigIntEquals: Performs a strict comparison. Since it acts as a type guard, it returns `false` if the types do not match (e.g., comparing `bigint` to `number`) or the value is not a `bigint`.
- strictBigIntEquals: Enforces that both operands are of type `bigint`. If a parameter is not a `bigint` (e.g., a string or a regular number), an error is thrown.

> **Note for TypeScript users:**
> Both functions act as **Type Guards**, narrowing the variable type to `bigint` within conditional blocks.

## Usage

### Standard Import
```ts
import { bigIntEquals, strictBigIntEquals } from "@js-augment/bigint";

bigIntEquals(42n, 42n);          // true
bigIntEquals(42n, 43n);          // false
bigIntEquals(42n, 42);           // false (bigint vs. number)
bigIntEquals("42", "42");        // false (wrong type)

try {
  strictBigIntEquals(100n, 100n); // true
  strictBigIntEquals(100n, 100 as any); // Throws a TypeError!
} catch (e) {
  console.error(e.message);
}

// TypeScript Example
const input: unknown = 1000n;

if (bigIntEquals(input, 1000n)) {
  // input is narrowed to 'bigint' here
  console.log("Value equals exactly 1000n.");
}
```

### Global Registration
By using @js-augment/bigint/register-global.mjs, the functions are available via the global BigInt object:

```ts
import "@js-augment/bigint/register-global.mjs";

BigInt.equals(1n, 1n);        // true
BigInt.Strict.equals(1n, 2n); // false
```

## Behavior

| Input (value, other) | bigIntEquals | strictBigIntEquals | Explanation                         |
|----------------------|:------------:|:------------------:|-------------------------------------|
| 42n, 42n             |     true     |        true        | Identical BigInt values             |
| 42n, 43n             |    false     |       false        | Different BigInt values             |
| 42n, 42              |    false     |       Error        | Different types (bigint vs. number) |
| "42", "42"           |    false     |       Error        | Wrong type (string)                 |
| null, null           |    false     |       Error        | Wrong type                          |
| 0n, 0n               |     true     |        true        | Identical zero values               |

The strict variants throw a TypeError if either of the passed values is not a valid `bigint`.