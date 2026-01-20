# isBigIntBetween / strictIsBigIntBetween

Checks if a `bigint` value falls within a specified range.

## Use Case

These functions are used to validate large integers against an interval. This is useful for memory offsets, database IDs in high ranges, or cryptographic parameters that must stay within a specific corridor.

**Advantage of these functions:**
They combine range checking and the logic for inclusivity/exclusivity of boundaries specifically for the `bigint` type. This replaces manual comparisons like `value >= start && value <= end`.
- isBigIntBetween: It acts leniency. If the value, start, or end are not valid BigInts, it returns `false`. Additionally, it automatically handles swapped start and end values if `start > end`.
- strictIsBigIntBetween: Enforces strict `bigint` types and a logically correct range definition (end value must be greater than start value). It throws appropriate errors (TypeError or RangeError) for logic errors or incorrect types.

> **Note for TypeScript users:**
> Both functions act as **Type Guards**, narrowing the variable type to `bigint` within conditional blocks.

## Usage

### Standard Import
```ts
import { isBigIntBetween, strictIsBigIntBetween } from "@js-augment/bigint";

isBigIntBetween(5n, 1n, 10n);          // true (inclusive by default)
isBigIntBetween(10n, 1n, 10n, false);   // false (boundary exclusive)
isBigIntBetween(5n, 10n, 1n);          // true (swapped boundaries are handled)

try {
  strictIsBigIntBetween(5n, 1n, 10n);  // true
  strictIsBigIntBetween(5n, 10n, 1n);  // Throws a RangeError (logic error)!
} catch (e) {
  console.error(e.message);
}

// TypeScript Example
const offset: unknown = 500n;

if (isBigIntBetween(offset, 0n, 1000n)) {
  // offset is narrowed to 'bigint' here
  console.log(`Valid offset: ${offset}n`);
}
```

### Global Registration
By using @js-augment/bigint/register-global.mjs, the functions are available via the global BigInt object:

```ts
import "@js-augment/bigint/register-global.mjs";

BigInt.isBetween(5n, 0n, 10n);        // true
BigInt.Strict.isBetween(5n, 0n, 10n); // true
```

## Behavior

| Input (value, start, end, inc) | isBigIntBetween | strictIsBigIntBetween | Explanation                           |
|--------------------------------|:---------------:|:---------------------:|---------------------------------------|
| 5n, 1n, 10n, true              |      true       |         true          | Value is within range                 |
| 1n, 1n, 10n, true              |      true       |         true          | Lower boundary (inclusive)            |
| 1n, 1n, 10n, false             |      false      |         false         | Lower boundary (exclusive)            |
| 10n, 1n, 10n, true             |      true       |         true          | Upper boundary (inclusive)            |
| 5n, 10n, 1n, true              |      true       |         Error         | Swapping only allowed in lenient      |
| 5, 1n, 10n, true               |      false      |         Error         | Wrong type (number instead of bigint) |
| "5", 1n, 10n, true             |      false      |         Error         | Wrong type (string)                   |
| null, 1n, 10n, true            |      false      |         Error         | Wrong type                            |

The strict variants throw an error if parameters are not BigInts, the type is incorrect, or the range is logically invalid.