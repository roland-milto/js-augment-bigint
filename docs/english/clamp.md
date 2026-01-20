# bigIntClamp / strictBigIntClamp

Restricts a `bigint` value to be within a specified range [min, max]. If the value is outside the range, it is set to the nearest boundary.

## Use Case

These functions are used to validate large integers that must remain within strict bounds, such as memory offsets, large counters, or cryptographic parameters.

**Advantage of these functions:**
They provide a type-safe and readable alternative to nested comparisons specifically for the `bigint` type.
- bigIntClamp: It acts leniency. If inputs are not `bigint`, it returns `null`. If the minimum is specified as greater than the maximum, the function automatically swaps the boundaries.
- strictBigIntClamp: Enforces strict `bigint` types and a logically correct range definition (maximum must be greater than the minimum). It throws an exception on error.

> **Note for Developers:**
> Unlike regular numbers (`Number.clamp`), the lenient version here returns `null` instead of `NaN`, as `NaN` does not exist for the `bigint` type.

## Usage

### Standard Import
```ts
import { bigIntClamp, strictBigIntClamp } from "@js-augment/bigint";

bigIntClamp(50n, 0n, 100n);    // 50n
bigIntClamp(-10n, 0n, 100n);   // 0n
bigIntClamp(150n, 0n, 100n);   // 100n
bigIntClamp(50n, 100n, 0n);    // 50n (automatically swaps min/max)

try {
  strictBigIntClamp(5n, 10n, 20n); // 10n (clamped to minimum)
  strictBigIntClamp(50n, 100n, 0n); // Throws a RangeError!
} catch (e) {
  console.error(e.message);
}

// TypeScript Example
const largeInput: unknown = 500n;
const clamped = bigIntClamp(largeInput, 0n, 100n); // 100n
```

### Global Registration
By using @js-augment/bigint/register-global.mjs, the functions are available via the global BigInt object:

```ts
import "@js-augment/bigint/register-global.mjs";

BigInt.clamp(120n, 0n, 100n);        // 100n
BigInt.Strict.clamp(120n, 0n, 100n); // 100n
```

## Behavior

| Input (value, min, max) | bigIntClamp | strictBigIntClamp | Explanation                           |
|-------------------------|:-----------:|:-----------------:|---------------------------------------|
| 50n, 0n, 100n           |     50n     |        50n        | Value within range                    |
| -10n, 0n, 100n          |     0n      |        0n         | Clamped to lower bound                |
| 150n, 0n, 100n          |    100n     |       100n        | Clamped to upper bound                |
| 50n, 100n, 0n           |     50n     |       Error       | Swapping only allowed in lenient      |
| 50, 0n, 100n            |    null     |       Error       | Wrong type (number instead of bigint) |
| "50", 0n, 100n          |    null     |       Error       | Wrong type (string)                   |
| null, 0n, 100n          |    null     |       Error       | Wrong type                            |

The strict variants throw an error (TypeError or RangeError) if parameters are not bigint or if the range (min > max) is logically invalid.