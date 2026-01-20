# isBigIntMinimum / strictIsBigIntMinimum

Checks if a value is a `bigint` and is at least a specified minimum value (≥ minimum).

## Use Case

These functions are ideal for validating large integers that must not fall below a lower bound. Typical use cases include minimum IDs, large counters, or file system offsets that must meet a specific threshold.

**Advantage of these functions:**
They ensure that both the value to be checked and the reference value (minimum) are of type `bigint` before the comparison takes place. This prevents precision loss or logic errors that could arise if `bigint` is accidentally compared with regular JavaScript numbers (`number`).
- isBigIntMinimum: Acts leniency towards data types. If the value or the minimum is not a valid `bigint`, it returns `false`.
- strictIsBigIntMinimum: Enforces that both parameters are of type `bigint`. If an invalid type (e.g., a string or a regular number) is passed, the function throws an error (TypeError).

> **Note for TypeScript users:**
> Both functions act as **Type Guards**, narrowing the variable type to `bigint` within conditional blocks.

## Usage

### Standard Import
```ts
import { isBigIntMinimum, strictIsBigIntMinimum } from "@js-augment/bigint";

isBigIntMinimum(10n, 10n);         // true (exact match)
isBigIntMinimum(15n, 10n);         // true (above minimum)
isBigIntMinimum(5n, 10n);          // false (too small)
isBigIntMinimum("15", 10n);        // false (wrong type)

try {
  strictIsBigIntMinimum(15n, 10n); // true
  strictIsBigIntMinimum(15n, 10);  // Throws a TypeError (minimum must be bigint)!
} catch (e) {
  console.error(e.message);
}

// TypeScript Example
const bigId: unknown = 5000n;

if (isBigIntMinimum(bigId, 1000n)) {
  // bigId is narrowed to 'bigint' here
  console.log(`ID ${bigId}n meets the minimum requirement.`);
}
```

### Global Registration
By using @js-augment/bigint/register-global.mjs, the functions are available via the global BigInt object:

```ts
import "@js-augment/bigint/register-global.mjs";

BigInt.isMinimum(10n, 5n);        // true
BigInt.Strict.isMinimum(3n, 5n);  // false
```

## Behavior

| Input (value, minimum) | isBigIntMinimum | strictIsBigIntMinimum | Explanation                           |
|------------------------|:---------------:|:---------------------:|---------------------------------------|
| 10n, 5n                |      true       |         true          | Greater than minimum                  |
| 5n, 5n                 |      true       |         true          | Equal to minimum                      |
| 3n, 5n                 |      false      |         false         | Less than minimum                     |
| 15, 10n                |      false      |         Error         | Wrong type (number instead of bigint) |
| 15n, 10                |      false      |         Error         | Minimum is number (wrong type)        |
| "15", 10n              |      false      |         Error         | Wrong type (string)                   |
| null, 10n              |      false      |         Error         | Wrong type                            |
| undefined, 10n         |      false      |         Error         | Wrong type                            |

The strict variants throw a TypeError if the passed value or the minimum is not a valid `bigint`.