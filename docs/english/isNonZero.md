# isBigIntNonZero / strictIsBigIntNonZero

Checks if a value is a non-zero `bigint` (≠ 0n).

## Use Case

These functions are essential for avoiding division-by-zero errors with large integers or ensuring that a `bigint` variable (such as an ID, index, or counter) holds an active value.

**Advantage of these functions:**
They provide an explicit and type-safe check for the "presence of a non-zero value" specifically for `bigint`. This prevents errors caused by implicit type coercion or accidental comparison with the regular number `0`, which can lead to logical errors with BigInts.
- isBigIntNonZero: It acts leniency. If the value is not a `bigint` or is exactly `0n`, it returns `false`. Both positive and negative BigInts (except zero) return `true`.
- strictIsBigIntNonZero: Enforces the `bigint` type. If a value is passed that is not a `bigint` (e.g., a regular number or a string), the function throws an error (TypeError).

> **Note for TypeScript users:**
> Both functions act as **Type Guards**, narrowing the variable type to `bigint` within conditional blocks.

## Usage

### Standard Import
```ts
import { isBigIntNonZero, strictIsBigIntNonZero } from "@js-augment/bigint";

isBigIntNonZero(42n);           // true
isBigIntNonZero(-1n);          // true (negative values are non-zero)
isBigIntNonZero(0n);            // false
isBigIntNonZero("42");          // false (wrong type)

try {
  strictIsBigIntNonZero(1n);    // true
  strictIsBigIntNonZero(0n);    // false
  strictIsBigIntNonZero(42);    // Throws a TypeError!
} catch (e) {
  console.error(e.message);
}

// TypeScript Example
const bigId: unknown = 12345n;

if (isBigIntNonZero(bigId)) {
  // bigId is narrowed to 'bigint' here
  console.log(`Valid ID: ${bigId}n`);
}
```

### Global Registration
By using @js-augment/bigint/register-global.mjs, the functions are available via the global BigInt object:

```ts
import "@js-augment/bigint/register-global.mjs";

BigInt.isNonZero(100n);        // true
BigInt.Strict.isNonZero(0n);   // false
```

## Behavior

| Input     | isBigIntNonZero | strictIsBigIntNonZero | Explanation                           |
|-----------|:---------------:|:---------------------:|---------------------------------------|
| 1n        |      true       |         true          | Positive BigInt                       |
| -1n       |      true       |         true          | Negative BigInt                       |
| 0n        |      false      |         false         | Zero is not allowed                   |
| 10        |      false      |         Error         | Wrong type (number instead of bigint) |
| "10"      |      false      |         Error         | Wrong type (string)                   |
| null      |      false      |         Error         | Wrong type                            |
| undefined |      false      |         Error         | Wrong type                            |

The strict variants throw a TypeError if the passed value is not a valid bigint type.