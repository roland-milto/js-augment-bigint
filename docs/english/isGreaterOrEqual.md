# isBigIntGreaterOrEqual / strictIsBigIntGreaterOrEqual

Checks if a `bigint` value is greater than or equal to a specified threshold (≥ threshold).

## Use Case

These functions are used for magnitude comparisons of large integers. They are ideal for validations where a minimum value must be met, such as minimum stock levels in databases, age verification with large timestamps, or cryptographic minimum requirements.

**Advantage of these functions:**
They combine type checking and numerical comparison specifically for the `bigint` type. Unlike the standard `>=` operator, these guards ensure that both operands are of type `bigint`. This prevents errors caused by implicit type coercion or accidental comparison with regular numbers (`number`), which could lead to precision loss.
- isBigIntGreaterOrEqual: It acts leniency. If either the value or the threshold is not a valid `bigint`, it returns `false`.
- strictIsBigIntGreaterOrEqual: Enforces strict `bigint` types. If either parameter is not a `bigint`, a TypeError is thrown.

> **Note for TypeScript users:**
> Both functions act as **Type Guards**, narrowing the variable type to `bigint` within conditional blocks.

## Usage

### Standard Import
```ts
import { isBigIntGreaterOrEqual, strictIsBigIntGreaterOrEqual } from "@js-augment/bigint";

isBigIntGreaterOrEqual(10n, 5n);           // true
isBigIntGreaterOrEqual(10n, 10n);          // true (equality allowed)
isBigIntGreaterOrEqual(5n, 10n);           // false
isBigIntGreaterOrEqual("10", 10n);         // false (no automatic conversion)

try {
  strictIsBigIntGreaterOrEqual(10n, 10n);  // true
  strictIsBigIntGreaterOrEqual(10n, null as any); // Throws a TypeError!
} catch (e) {
  console.error(e.message);
}

// TypeScript Example
const balance: unknown = 5000n;
const minimumRequired = 1000n;

if (isBigIntGreaterOrEqual(balance, minimumRequired)) {
  // balance is narrowed to 'bigint' here
  console.log("Minimum balance available.");
}
```

### Global Registration
By using @js-augment/bigint/register-global.mjs, the functions are available via the global BigInt object:

```ts
import "@js-augment/bigint/register-global.mjs";

BigInt.isGreaterOrEqual(10n, 5n);        // true
BigInt.Strict.isGreaterOrEqual(5n, 10n); // false
```

## Behavior

| Input (value, threshold) | isBigIntGreaterOrEqual | strictIsBigIntGreaterOrEqual | Explanation                      |
|--------------------------|:----------------------:|:----------------------------:|----------------------------------|
| 10n, 5n                  |          true          |             true             | Greater than threshold           |
| 10n, 10n                 |          true          |             true             | Equal to threshold               |
| 5n, 10n                  |         false          |            false             | Less than threshold              |
| "10", 10n                |         false          |            Error             | Value is not a bigint            |
| 10n, 10                  |         false          |            Error             | Threshold is number (wrong type) |
| null, 10n                |         false          |            Error             | Wrong type                       |
| 10n, undefined           |         false          |            Error             | Threshold missing                |

The strict variants throw a TypeError if either of the passed values is not a valid `bigint`.