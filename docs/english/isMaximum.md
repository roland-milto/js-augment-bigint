# isBigIntMaximum / strictIsBigIntMaximum

Checks if a value is a `bigint` and does not exceed a specified maximum value (≤ maximum).

## Use Case

These functions are used to validate upper bounds for large integers.
Typical applications include checking maximum allowed database IDs, bitmask limits, or thresholds in cryptographic calculations.

**Advantage of these functions:**
They ensure that both the value to be checked and the reference value (maximum) are of type `bigint` before the comparison takes place.
This prevents errors caused by implicit type coercion or accidental comparison with regular numbers (`number`), which could lead to precision loss for huge values.
- isBigIntMaximum: Acts leniency towards data types. If the value or the maximum is not a valid `bigint`, it returns `false`.
- strictIsBigIntMaximum: Enforces that both parameters are of type `bigint`. If incorrect types are passed (e.g., string or regular number), an error is thrown.

> **Note for TypeScript users:**
> Both functions act as **Type Guards**, narrowing the variable type to `bigint` within conditional blocks.

## Usage

### Standard Import
```ts
import { isBigIntMaximum, strictIsBigIntMaximum } from "@js-augment/bigint";

isBigIntMaximum(50n, 100n);          // true
isBigIntMaximum(100n, 100n);         // true (exact match)
isBigIntMaximum(101n, 100n);         // false (exceeds maximum)
isBigIntMaximum("50", 100n);         // false (wrong type)

try {
  strictIsBigIntMaximum(150n, 100n); // false
  strictIsBigIntMaximum(null, 100n); // Throws a TypeError!
} catch (e) {
  console.error(e.message);
}

// TypeScript Example
const largeValue: unknown = 5000n;
const limit = 10000n;

if (isBigIntMaximum(largeValue, limit)) {
  // largeValue is narrowed to 'bigint' here
  console.log(`Value ${largeValue}n is within the limit.`);
}
```

### Global Registration
By using @js-augment/bigint/register-global.mjs, the functions are available via the global BigInt object:

```ts
import "@js-augment/bigint/register-global.mjs";

BigInt.isMaximum(42n, 100n);        // true
BigInt.Strict.isMaximum(150n, 100n); // false
```

## Behavior

| Input (value, maximum) | isBigIntMaximum | strictIsBigIntMaximum | Explanation                           |
|------------------------|:---------------:|:---------------------:|---------------------------------------|
| 50n, 100n              |      true       |         true          | Less than maximum                     |
| 100n, 100n             |      true       |         true          | Equal to maximum                      |
| 101n, 100n             |      false      |         false         | Greater than maximum                  |
| 50, 100n               |      false      |         Error         | Wrong type (number instead of bigint) |
| "50", 100n             |      false      |         Error         | Wrong type (string)                   |
| null, 100n             |      false      |         Error         | Wrong type                            |
| 100n, 100              |      false      |         Error         | Maximum is number (wrong type)        |

The strict variants throw a TypeError if the passed value or the maximum is not a valid `bigint`.