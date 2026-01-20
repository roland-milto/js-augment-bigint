# isBigIntGreater / strictIsBigIntGreater

Checks if a `bigint` value is greater than a specified threshold (> threshold).

## Use Case

These functions are used for strict magnitude comparisons of large integers. They are ideal for validations where a value must exceed a certain limit, such as minimum balances in high ranges, cryptographic checks, or safety limits.

**Advantage of these functions:**
They combine type checking and numerical comparison for `bigint`. Unlike the standard `>` operator, these guards ensure that both operands are of type `bigint`. This prevents logical errors caused by comparing different numeric types (e.g., `bigint` vs. `number`), which can often lead to confusion in JavaScript.
- isBigIntGreater: Acts leniency. If either the value or the threshold is not a valid `bigint`, it returns `false`.
- strictIsBigIntGreater: Enforces strict `bigint` types. If either parameter is not a `bigint`, a TypeError is thrown.

> **Note for TypeScript users:**
> Both functions act as **Type Guards**, narrowing the variable type to `bigint` within conditional blocks.

## Usage

### Standard Import
```ts
import { isBigIntGreater, strictIsBigIntGreater } from "@js-augment/bigint";

isBigIntGreater(10n, 5n);          // true
isBigIntGreater(10n, 10n);         // false (equality is not "greater than")
isBigIntGreater(5n, 10n);          // false
isBigIntGreater("10", 5n);         // false (no automatic conversion)

try {
  strictIsBigIntGreater(100n, 50n); // true
  strictIsBigIntGreater(10n, "5" as any); // Throws a TypeError!
} catch (e) {
  console.error(e.message);
}

// TypeScript Example
const amount: unknown = 150n;
const threshold = 100n;

if (isBigIntGreater(amount, threshold)) {
  // amount is narrowed to 'bigint' here
  console.log("Threshold exceeded.");
}
```

### Global Registration
By using @js-augment/bigint/register-global.mjs, the functions are available via the global BigInt object:

```ts
import "@js-augment/bigint/register-global.mjs";

BigInt.isGreater(10n, 5n);        // true
BigInt.Strict.isGreater(5n, 10n); // false
```

## Behavior

| Input (value, threshold) | isBigIntGreater | strictIsBigIntGreater | Explanation                           |
|--------------------------|:---------------:|:---------------------:|---------------------------------------|
| 10n, 5n                  |      true       |         true          | Greater than threshold                |
| 10n, 10n                 |      false      |         false         | Equality is not greater than          |
| 5n, 10n                  |      false      |         false         | Less than threshold                   |
| 10, 5n                   |      false      |         Error         | Wrong type (number instead of bigint) |
| 10n, "5"                 |      false      |         Error         | Threshold is not a bigint             |
| null, 5n                 |      false      |         Error         | Wrong type                            |
| 10n, undefined           |      false      |         Error         | Threshold missing                     |

The strict variants throw a TypeError if either of the passed values is not a valid `bigint`.