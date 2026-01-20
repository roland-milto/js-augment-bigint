# isBigIntMultipleOf / strictIsBigIntMultipleOf

Checks if a `bigint` value is a multiple of a specified base (i.e., divisible by the base without a remainder).

## Use Case

These functions are useful for validating large integers in fixed intervals. Typical applications include memory alignment checks, cryptographic calculations, or the distribution of data packets into fixed block sizes within high numerical ranges.

**Advantage of these functions:**
They provide a safe encapsulation of the modulo operation (`%`) for the `bigint` type and actively prevent division-by-zero errors. By explicitly checking for `bigint`, they avoid errors that could occur when mixing with the `number` type.
- isBigIntMultipleOf: It acts leniency. If the value is not a `bigint` or the base is zero (mathematically disallowed), it returns `false`.
- strictIsBigIntMultipleOf: Enforces valid `bigint` parameters. If a parameter is not of type `bigint` or the base is zero, the function throws an error (TypeError or RangeError).

> **Note for TypeScript users:**
> Both functions act as **Type Guards**, narrowing the variable type to `bigint` within conditional blocks.

## Usage

### Standard Import
```ts
import { isBigIntMultipleOf, strictIsBigIntMultipleOf } from "@js-augment/bigint";

isBigIntMultipleOf(12n, 3n);       // true (12n is 4n * 3n)
isBigIntMultipleOf(12n, 5n);       // false
isBigIntMultipleOf(12n, 0n);       // false (prevents division by zero)

try {
  strictIsBigIntMultipleOf(20n, 5n); // true
  strictIsBigIntMultipleOf(20n, 0n); // Throws a RangeError!
} catch (e) {
  console.error(e.message);
}

// TypeScript Example
const sequence: unknown = 15n;

if (isBigIntMultipleOf(sequence, 5n)) {
  // sequence is narrowed to 'bigint' here
  console.log(`${sequence}n is a multiple of 5n.`);
}
```

### Global Registration
By using @js-augment/bigint/register-global.mjs, the functions are available via the global BigInt object:

```ts
import "@js-augment/bigint/register-global.mjs";

BigInt.isMultipleOf(10n, 2n);        // true
BigInt.Strict.isMultipleOf(10n, 3n); // false
```

## Behavior

| Input (value, base) | isBigIntMultipleOf | strictIsBigIntMultipleOf | Explanation                           |
|---------------------|:------------------:|:------------------------:|---------------------------------------|
| 12n, 3n             |        true        |           true           | Valid multiple                        |
| 10n, 5n             |        true        |           true           | Valid multiple                        |
| 7n, 2n              |       false        |          false           | Remainder exists (modulo !== 0n)      |
| 12n, 0n             |       false        |          Error           | Base zero is not allowed              |
| 12, 3n              |       false        |          Error           | Wrong type (number instead of bigint) |
| 12n, 3              |       false        |          Error           | Base has wrong type (number)          |
| null, 5n            |       false        |          Error           | Wrong type                            |

The strict variants throw an error if the parameters are not of type `bigint` or the base is zero.