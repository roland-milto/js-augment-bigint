# isBigIntPositive / strictIsBigIntPositive

Checks if a `bigint` value is positive (> 0n).

## Use Case

These functions are used to validate large integers that must strictly be greater than zero.
Typical use cases include counters, database IDs, or cryptographic parameters in high numerical ranges where zero or negative values are invalid.

**Advantage of these functions:**
They provide an explicit and type-safe check for positive values specifically for the `bigint` type.
This prevents errors caused by implicit type coercion or accidental comparison with the regular number `0`, which can lead to logical errors with BigInts.
- isBigIntPositive: It acts leniency. If the value is not a `bigint` or is less than or equal to `0n`, it simply returns `false`.
- strictIsBigIntPositive: Enforces the `bigint` type. If an incorrect type (e.g., a string or a regular number) is passed, the function throws an error (TypeError).

> **Note for TypeScript users:**
> Both functions act as **Type Guards**, narrowing the variable type to `bigint` within conditional blocks.

## Usage

### Standard Import
```ts
import { isBigIntPositive, strictIsBigIntPositive } from "@js-augment/bigint";

isBigIntPositive(42n);            // true
isBigIntPositive(0n);             // false (zero is not positive)
isBigIntPositive(-5n);            // false
isBigIntPositive("42");           // false (wrong type)

try {
  strictIsBigIntPositive(1n);     // true
  strictIsBigIntPositive(42);     // Throws a TypeError!
} catch (e) {
  console.error(e.message);
}

// TypeScript Example
const bigId: unknown = 1000n;

if (isBigIntPositive(bigId)) {
  // bigId is narrowed to 'bigint' here
  console.log(`Valid ID: ${bigId}n`);
}
```

### Global Registration
By using @js-augment/bigint/register-global.mjs, the functions are available via the global BigInt object:

```ts
import "@js-augment/bigint/register-global.mjs";

BigInt.isPositive(100n);        // true
BigInt.Strict.isPositive(0n);   // false
```

## Behavior

| Input     | isBigIntPositive | strictIsBigIntPositive | Explanation                           |
|-----------|:----------------:|:----------------------:|---------------------------------------|
| 1n        |       true       |          true          | Positive BigInt                       |
| 1000000n  |       true       |          true          | Very large positive BigInt            |
| 0n        |      false       |         false          | Zero is not positive                  |
| -1n       |      false       |         false          | Negative BigInt                       |
| 42        |      false       |         Error          | Wrong type (number instead of bigint) |
| "42"      |      false       |         Error          | Wrong type (string)                   |
| null      |      false       |         Error          | Wrong type                            |
| undefined |      false       |         Error          | Wrong type                            |

The strict variants throw a TypeError if the passed value is not a valid bigint type.