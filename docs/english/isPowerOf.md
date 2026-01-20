# isBigIntPowerOf / strictIsBigIntPowerOf

Checks if a `bigint` value is a power of a specified base (e.g., whether 16 is a power of 2).

## Use Case

These functions are useful for mathematical calculations in high numerical ranges, such as in cryptography or when analyzing memory structures and bitmasks based on powers of two.

**Advantage of these functions:**
Unlike regular numbers, where logarithms can lead to floating-point inaccuracies, these functions operate with absolute precision for `bigint`.
They use an optimized bitwise path for base 2 and exact iterative verification for other bases.
- isBigIntPowerOf: It acts leniency. If the value or base is not positive, or if the base is 1n (mathematically undefined for powers), it returns `false`.
- strictIsBigIntPowerOf: Enforces strict validity. If parameters are not positive or the base is 1n, the function throws an error (TypeError or RangeError).

> **Note for TypeScript users:**
> Both functions act as **Type Guards**, narrowing the variable type to `bigint` within conditional blocks.

## Usage

### Standard Import
```ts
import { isBigIntPowerOf, strictIsBigIntPowerOf } from "@js-augment/bigint";

isBigIntPowerOf(8n, 2n);           // true (2n^3 = 8n)
isBigIntPowerOf(1n, 10n);          // true (Any base^0 = 1n)
isBigIntPowerOf(10n, 2n);          // false
isBigIntPowerOf(8n, 1n);           // false (base 1n invalid)

try {
  strictIsBigIntPowerOf(16n, 2n);  // true
  strictIsBigIntPowerOf(8n, 1n);   // Throws a RangeError!
} catch (e) {
  console.error(e.message);
}

// TypeScript Example
const bigSize: unknown = 1024n;

if (isBigIntPowerOf(bigSize, 2n)) {
  // bigSize is narrowed to 'bigint' here
  console.log(`${bigSize}n is a valid power of two.`);
}
```

### Global Registration
By using @js-augment/bigint/register-global.mjs, the functions are available via the global BigInt object:

```ts
import "@js-augment/bigint/register-global.mjs";

BigInt.isPowerOf(27n, 3n);        // true
BigInt.Strict.isPowerOf(16n, 2n); // true
```

## Behavior

| Input (value, base) | isBigIntPowerOf | strictIsBigIntPowerOf | Explanation                               |
|---------------------|:---------------:|:---------------------:|-------------------------------------------|
| 8n, 2n              |      true       |         true          | Valid (2^3)                               |
| 1n, 5n              |      true       |         true          | Any positive base to the power of 0 is 1n |
| 10n, 2n             |      false      |         false         | 10 is not a power of 2                    |
| 8n, 1n              |      false      |         Error         | Base 1n is mathematically invalid         |
| -8n, 2n             |      false      |         Error         | Value must be positive                    |
| 8n, -2n             |      false      |         Error         | Base must be positive                     |
| 8, 2n               |      false      |         Error         | Wrong type (number instead of bigint)     |
| null, 2n            |      false      |         Error         | Wrong type                                |

The strict variants throw an error if parameters are not positive, the type is incorrect, or the base is 1n.