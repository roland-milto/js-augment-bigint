# isBigIntOdd / strictIsBigIntOdd

Checks if a `bigint` value is an odd number.

## Use Case

These functions are used to determine the parity of large integers.
This is useful for mathematical calculations, logic branching, or identifying every other element in large datasets (e.g., zebra-striping table rows with BigInt IDs).

**Advantage of these functions:**
They provide a type-safe way to check for oddness specifically for the `bigint` type.
Since `bigint` and `number` are distinct types in JavaScript, these guards prevent logical errors that could arise from accidentally comparing with regular numbers.
- isBigIntOdd: It acts leniency. If the value is not a `bigint`, it simply returns false.
- strictIsBigIntOdd: Enforces the `bigint` type. If an incorrect type (e.g., a regular number or a string) is passed, the function throws an error (TypeError).

> **Note for TypeScript users:**
> Both functions act as **Type Guards**, narrowing the variable type to `bigint` within conditional blocks.

## Usage

### Standard Import
```ts
import { isBigIntOdd, strictIsBigIntOdd } from "@js-augment/bigint";

isBigIntOdd(5n);            // true
isBigIntOdd(-3n);           // true (negative odd big integers)
isBigIntOdd(2n);            // false (even big integer)
isBigIntOdd(5);             // false (wrong type: number instead of bigint)

try {
  strictIsBigIntOdd(7n);    // true
  strictIsBigIntOdd(5);     // Throws a TypeError!
} catch (e) {
  console.error(e.message);
}

// TypeScript Example
const bigValue: unknown = 11n;

if (isBigIntOdd(bigValue)) {
  // bigValue is narrowed to 'bigint' here
  console.log(`${bigValue}n is odd.`);
}
```

### Global Registration
By using @js-augment/bigint/register-global.mjs, the functions are available via the global BigInt object:

```ts
import "@js-augment/bigint/register-global.mjs";

BigInt.isOdd(3n);           // true
BigInt.Strict.isOdd(4n);    // false
```

## Behavior

| Input     | isBigIntOdd | strictIsBigIntOdd | Explanation             |
|-----------|:-----------:|:-----------------:|-------------------------|
| 5n        |    true     |       true        | Positive odd number     |
| -3n       |    true     |       true        | Negative odd number     |
| 2n        |    false    |       false       | Even number             |
| 0n        |    false    |       false       | Zero is considered even |
| 5         |    false    |       Error       | Wrong type (number)     |
| "5"       |    false    |       Error       | Wrong type (string)     |
| null      |    false    |       Error       | Wrong type              |
| undefined |    false    |       Error       | Wrong type              |

The strict variants throw a TypeError if the passed value is not a valid bigint type.