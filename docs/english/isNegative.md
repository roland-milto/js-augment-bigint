# isBigIntNegative / strictIsBigIntNegative

Checks if a `bigint` value is negative (< 0n).

## Use Case

These functions are used to validate large integers that must strictly be within the negative range. This is useful for representing debt amounts in high numerical ranges, negative offsets in large datasets, or specific mathematical calculations involving BigInts.

**Advantage of these functions:**
They provide a precise check for negative values specifically for the `bigint` type and prevent errors caused by accidentally comparing with regular JavaScript numbers (`number`).
- isBigIntNegative: It acts leniency. If the value is not a `bigint`, it simply returns `false`. Zero is also considered non-negative.
- strictIsBigIntNegative: Enforces the `bigint` type. If an incorrect type (e.g., a string or a regular number) is passed, the function throws an error (TypeError).

> **Note for TypeScript users:**
> Both functions act as **Type Guards**, narrowing the variable type to `bigint` within conditional blocks.

## Usage

### Standard Import
```ts
import { isBigIntNegative, strictIsBigIntNegative } from "@js-augment/bigint";

isBigIntNegative(-42n);           // true
isBigIntNegative(0n);             // false (zero is not negative)
isBigIntNegative(42n);            // false
isBigIntNegative("-42");          // false (wrong type)

try {
  strictIsBigIntNegative(-10n);   // true
  strictIsBigIntNegative("-10");  // Throws a TypeError!
} catch (e) {
  console.error(e.message);
}

// TypeScript Example
const bigValue: unknown = -1000n;

if (isBigIntNegative(bigValue)) {
  // bigValue is narrowed to 'bigint' here
  console.log(`Negative value: ${bigValue}n`);
}
```

### Global Registration
By using @js-augment/bigint/register-global.mjs, the functions are available via the global BigInt object:

```ts
import "@js-augment/bigint/register-global.mjs";

BigInt.isNegative(-1n);        // true
BigInt.Strict.isNegative(-5n); // true
```

## Behavior

| Input     | isBigIntNegative | strictIsBigIntNegative | Explanation                           |
|-----------|:----------------:|:----------------------:|---------------------------------------|
| -1n       |       true       |          true          | Negative BigInt                       |
| -1000000n |       true       |          true          | Very large negative BigInt            |
| 0n        |      false       |         false          | Zero is not negative                  |
| 1n        |      false       |         false          | Positive BigInt                       |
| -1        |      false       |         Error          | Wrong type (number instead of bigint) |
| "-1n"     |      false       |         Error          | Wrong type (string)                   |
| null      |      false       |         Error          | Wrong type                            |
| undefined |      false       |         Error          | Wrong type                            |

The strict variants throw a TypeError if the passed value is not a valid bigint type.