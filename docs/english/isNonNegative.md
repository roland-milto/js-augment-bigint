# isBigIntNonNegative / strictIsBigIntNonNegative

Checks if a value is a non-negative `bigint` (≥ 0n).

## Use Case

These functions are ideal for validating values representing natural numbers, including zero. Common use cases include large database IDs, counters, quantities, or memory offsets in high numerical ranges.

**Advantage of these functions:**
They ensure that the check is type-safe for `bigint`. This prevents errors caused by accidentally comparing with regular JavaScript numbers (`number`), which could lead to inaccuracies for values outside the safe integer range.
- isBigIntNonNegative: Acts leniency towards data types. If the value is not a `bigint` or is in the negative range, it returns `false`.
- strictIsBigIntNonNegative: Enforces the `bigint` type. If an invalid type (e.g., a string or a regular number) is passed, the function throws an error (TypeError).

> **Note for TypeScript users:**
> Both functions act as **Type Guards**, narrowing the variable type to `bigint` within conditional blocks.

## Usage

### Standard Import
```ts
import { isBigIntNonNegative, strictIsBigIntNonNegative } from "@js-augment/bigint";

isBigIntNonNegative(42n);           // true
isBigIntNonNegative(0n);            // true
isBigIntNonNegative(-1n);           // false
isBigIntNonNegative("42");          // false (wrong type)

try {
  strictIsBigIntNonNegative(0n);    // true
  strictIsBigIntNonNegative(42);    // Throws a TypeError!
} catch (e) {
  console.error(e.message);
}

// TypeScript Example
const bigCounter: unknown = 1000n;

if (isBigIntNonNegative(bigCounter)) {
  // bigCounter is narrowed to 'bigint' here
  console.log(`Counter value: ${bigCounter}n`);
}
```

### Global Registration
By using @js-augment/bigint/register-global.mjs, the functions are available via the global BigInt object:

```ts
import "@js-augment/bigint/register-global.mjs";

BigInt.isNonNegative(5n);        // true
BigInt.Strict.isNonNegative(0n); // true
```

## Behavior

| Input     | isBigIntNonNegative | strictIsBigIntNonNegative | Explanation                           |
|-----------|:-------------------:|:-------------------------:|---------------------------------------|
| 0n        |        true         |           true            | Zero is non-negative                  |
| 42n       |        true         |           true            | Positive BigInt                       |
| -1n       |        false        |           false           | Negative BigInt                       |
| 42        |        false        |           Error           | Wrong type (number instead of bigint) |
| "42"      |        false        |           Error           | Wrong type (string)                   |
| null      |        false        |           Error           | Wrong type                            |
| undefined |        false        |           Error           | Wrong type                            |

The strict variants throw a TypeError if the passed value is not a valid bigint type.