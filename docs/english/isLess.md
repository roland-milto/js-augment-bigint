# isBigIntLess / strictIsBigIntLess

Checks if a `bigint` value is less than a specified threshold (< threshold).

## Use Case

These functions are used for strict magnitude comparisons of large integers. They are ideal for validations where a value must remain below a certain limit, such as safety margins in memory regions, capacity limits, or thresholds in cryptographic protocols.

**Advantage of these functions:**
They combine type checking and numerical comparison specifically for the `bigint` type. Unlike the standard `<` operator, these guards ensure that both operands are of type `bigint`. This prevents unpredictable results or logical errors that could arise from comparing `bigint` with regular numbers (`number`).
- isBigIntLess: It acts leniency. If either the value or the threshold is not a valid `bigint`, it returns `false`.
- strictIsBigIntLess: Enforces strict `bigint` types. If either parameter is not a `bigint`, a TypeError is thrown.

> **Note for TypeScript users:**
> Both functions act as **Type Guards**, narrowing the variable type to `bigint` within conditional blocks.

## Usage

### Standard Import
```ts
import { isBigIntLess, strictIsBigIntLess } from "@js-augment/bigint";

isBigIntLess(5n, 10n);           // true
isBigIntLess(10n, 10n);          // false (equality is not "less than")
isBigIntLess(15n, 10n);          // false
isBigIntLess("5", 10n);          // false (no automatic conversion)

try {
  strictIsBigIntLess(-10n, 0n);  // true
  strictIsBigIntLess(5n, null as any); // Throws a TypeError!
} catch (e) {
  console.error(e.message);
}

// TypeScript Example
const currentSize: unknown = 500n;
const maxSize = 1000n;

if (isBigIntLess(currentSize, maxSize)) {
  // currentSize is narrowed to 'bigint' here
  console.log("Storage limit not yet reached.");
}
```

### Global Registration
By using @js-augment/bigint/register-global.mjs, the functions are available via the global BigInt object:

```ts
import "@js-augment/bigint/register-global.mjs";

BigInt.isLess(5n, 10n);        // true
BigInt.Strict.isLess(10n, 5n); // false
```

## Behavior

| Input (value, threshold) | isBigIntLess | strictIsBigIntLess | Explanation                                      |
|--------------------------|:------------:|:------------------:|--------------------------------------------------|
| 5n, 10n                  |     true     |        true        | Less than threshold                              |
| 10n, 10n                 |    false     |       false        | Equality is not less than                        |
| 11n, 10n                 |    false     |       false        | Greater than threshold                           |
| 5, 10n                   |    false     |       Error        | Value is not a bigint (number instead of bigint) |
| 10n, "10"                |    false     |       Error        | Threshold is not a bigint                        |
| null, 10n                |    false     |       Error        | Wrong type                                       |
| 10n, undefined           |    false     |       Error        | Threshold missing                                |

The strict variants throw a TypeError if either of the passed values is not a valid `bigint`.