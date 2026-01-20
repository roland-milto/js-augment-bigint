# isBigIntEven / strictIsBigIntEven

Checks if a `bigint` value is an even number.

## Use Case

These functions are used to determine the parity of large integers. This is useful for mathematical calculations, logic branching (e.g., processing every second element in a list of large IDs), or when working with bitwise operations on large datasets.

**Advantage of these functions:**
They ensure that the parity check is type-safe for `bigint`. Since JavaScript engines implement the remainder operator (`%`) efficiently for `bigint`, these guards provide a clean abstraction that correctly identifies negative even numbers (like `-2n`) as well.
- isBigIntEven: It acts leniency. If the value is not a `bigint`, it simply returns `false`.
- strictIsBigIntEven: Enforces the `bigint` type. If an incorrect type (e.g., a regular number or a string) is passed, the function throws an error (TypeError).

> **Note for TypeScript users:**
> Both functions act as **Type Guards**, narrowing the variable type to `bigint` within conditional blocks.

## Usage

### Standard Import
```ts
import { isBigIntEven, strictIsBigIntEven } from "@js-augment/bigint";

isBigIntEven(4n);           // true
isBigIntEven(-2n);          // true (negative even big integer)
isBigIntEven(7n);           // false
isBigIntEven(4);            // false (wrong type: number instead of bigint)

try {
  strictIsBigIntEven(10n);  // true
  strictIsBigIntEven(10);   // Throws a TypeError!
} catch (e) {
  console.error(e.message);
}

// TypeScript Example
const bigValue: unknown = 100n;

if (isBigIntEven(bigValue)) {
  // bigValue is narrowed to 'bigint' here
  console.log(`${bigValue}n is even.`);
}
```

### Global Registration
By using @js-augment/bigint/register-global.mjs, the functions are available via the global BigInt object:

```ts
import "@js-augment/bigint/register-global.mjs";

BigInt.isEven(2n);          // true
BigInt.Strict.isEven(3n);   // false
```

## Behavior

| Input     | isBigIntEven | strictIsBigIntEven | Explanation             |
|-----------|:------------:|:------------------:|-------------------------|
| 4n        |     true     |        true        | Positive even number    |
| -2n       |     true     |        true        | Negative even number    |
| 0n        |     true     |        true        | Zero is considered even |
| 7n        |    false     |       false        | Odd number              |
| 4         |    false     |       Error        | Wrong type (number)     |
| "4"       |    false     |       Error        | Wrong type (string)     |
| null      |    false     |       Error        | Wrong type              |
| undefined |    false     |       Error        | Wrong type              |

The strict variants throw a TypeError if the passed value is not a valid bigint type.