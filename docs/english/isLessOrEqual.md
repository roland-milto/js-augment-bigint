# isBigIntLessOrEqual / strictIsBigIntLessOrEqual

Checks if a `bigint` value is less than or equal to a specified threshold (≤ threshold).

## Use Case

These functions are used for magnitude comparisons of large integers. They are ideal for validations where a value must not exceed a certain limit, such as budget limits in high numerical ranges, storage quotas, or cryptographic thresholds.

**Advantage of these functions:**
They combine type checking and numerical comparison specifically for the `bigint` type. Unlike the standard `<=` operator, these guards ensure that both operands are of type `bigint`. This prevents logical errors caused by implicit type coercion or accidental comparison with regular numbers (`number`), which could lead to inaccurate results.
- isBigIntLessOrEqual: It acts leniency. If either the value or the threshold is not a valid `bigint`, it returns `false`.
- strictIsBigIntLessOrEqual: Enforces strict `bigint` types. If either parameter is not a `bigint`, a TypeError is thrown.

> **Note for TypeScript users:**
> Both functions act as **Type Guards**, narrowing the variable type to `bigint` within conditional blocks.

## Usage

### Standard Import
```ts
import { isBigIntLessOrEqual, strictIsBigIntLessOrEqual } from "@js-augment/bigint";

isBigIntLessOrEqual(5n, 10n);           // true
isBigIntLessOrEqual(10n, 10n);          // true (equality allowed)
isBigIntLessOrEqual(15n, 10n);          // false
isBigIntLessOrEqual("5", 10n);          // false (no automatic conversion)

try {
  strictIsBigIntLessOrEqual(10n, 10n);  // true
  strictIsBigIntLessOrEqual(10n, "10" as any); // Throws a TypeError!
} catch (e) {
  console.error(e.message);
}

// TypeScript Example
const usedSpace: unknown = 800n;
const quota = 1000n;

if (isBigIntLessOrEqual(usedSpace, quota)) {
  // usedSpace is narrowed to 'bigint' here
  console.log("Storage quota limit respected.");
}
```

### Global Registration
By using @js-augment/bigint/register-global.mjs, the functions are available via the global BigInt object:

```ts
import "@js-augment/bigint/register-global.mjs";

BigInt.isLessOrEqual(5n, 10n);        // true
BigInt.Strict.isLessOrEqual(15n, 10n); // false
```

## Behavior

| Input (value, threshold) | isBigIntLessOrEqual | strictIsBigIntLessOrEqual | Explanation                      |
|--------------------------|:-------------------:|:-------------------------:|----------------------------------|
| 5n, 10n                  |        true         |           true            | Less than threshold              |
| 10n, 10n                 |        true         |           true            | Equal to threshold               |
| 11n, 10n                 |        false        |           false           | Greater than threshold           |
| "5", 10n                 |        false        |           Error           | Value is not a bigint            |
| 10n, 5                   |        false        |           Error           | Threshold is number (wrong type) |
| null, 10n                |        false        |           Error           | Wrong type                       |
| 10n, undefined           |        false        |           Error           | Threshold missing                |

The strict variants throw a TypeError if either of the passed values is not a valid `bigint`.