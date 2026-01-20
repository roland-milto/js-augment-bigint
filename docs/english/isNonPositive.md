# isBigIntNonPositive / strictIsBigIntNonPositive

Checks if a value is a non-positive `bigint` (≤ 0n).

## Use Case

These functions are used to validate large integers that must be zero or less than zero.
Typical use cases include reverse counters in high numerical ranges, negative offsets in file systems, or representing debts/losses in financial applications using BigInts.

**Advantage of these functions:**
They ensure that the check is type-safe for `bigint`.
This prevents errors caused by implicit type coercion or accidental comparison with regular JavaScript numbers (`number`), which could lead to inaccurate results for huge values.
- isBigIntNonPositive: Acts leniency towards data types. If the value is not a `bigint` or is in the positive range (> 0n), it returns `false`.
- strictIsBigIntNonPositive: Enforces the `bigint` type. If an invalid type (e.g., a string or a regular number) is passed, the function throws an error (TypeError).

> **Note for TypeScript users:**
> Both functions act as **Type Guards**, narrowing the variable type to `bigint` within conditional blocks.

## Usage

### Standard Import
```ts
import { isBigIntNonPositive, strictIsBigIntNonPositive } from "@js-augment/bigint";

isBigIntNonPositive(-42n);          // true
isBigIntNonPositive(0n);            // true (zero is non-positive)
isBigIntNonPositive(1n);            // false
isBigIntNonPositive("-42");         // false (wrong type)

try {
  strictIsBigIntNonPositive(0n);    // true
  strictIsBigIntNonPositive(10n);   // false
  strictIsBigIntNonPositive("0");   // Throws a TypeError!
} catch (e) {
  console.error(e.message);
}

// TypeScript Example
const bigValue: unknown = -500n;

if (isBigIntNonPositive(bigValue)) {
  // bigValue is narrowed to 'bigint' here
  console.log(`Valid value: ${bigValue}n`);
}
```

### Global Registration
By using @js-augment/bigint/register-global.mjs, the functions are available via the global BigInt object:

```ts
import "@js-augment/bigint/register-global.mjs";

BigInt.isNonPositive(0n);        // true
BigInt.Strict.isNonPositive(-1n); // true
```

## Behavior

| Input     | isBigIntNonPositive | strictIsBigIntNonPositive | Explanation                           |
|-----------|:-------------------:|:-------------------------:|---------------------------------------|
| -42n      |        true         |           true            | Negative BigInt                       |
| 0n        |        true         |           true            | Zero is non-positive                  |
| 1n        |        false        |           false           | Positive BigInt                       |
| -1        |        false        |           Error           | Wrong type (number instead of bigint) |
| "-42"     |        false        |           Error           | Wrong type (string)                   |
| null      |        false        |           Error           | Wrong type                            |
| undefined |        false        |           Error           | Wrong type                            |

The strict variants throw a TypeError if the passed value is not a valid bigint type.