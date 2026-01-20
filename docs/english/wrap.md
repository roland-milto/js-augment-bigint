# bigIntWrap / strictBigIntWrap

Wraps a big integer within a cyclic bounded range [min, max).
If the value exceeds the bounds, it wraps around to the other end of the range (similar to an overflow in a circular buffer).

## Use Case

These functions are essential for cyclic calculations in high numerical ranges.
Typical use cases include cycling through huge indices in circular buffers, rotation within large bit structures, or logic sequences that must restart at zero (or another minimum) after reaching a maximum.

**Advantage of these functions:**
They simplify the modulo logic for `bigint`, which is often complex in standard JavaScript, especially when dealing with negative values.
Due to BigInt's integer arithmetic, these operations remain absolutely precise.
- bigIntWrap: It acts leniency. If inputs are not `bigint`, it returns `null`. If the minimum is specified as greater than the maximum, the function automatically swaps the boundaries.
- strictBigIntWrap: Enforces strict `bigint` types and a logically correct range definition (maximum must be greater than the minimum). It throws an exception on error.

> **Note for Developers:**
> The range is defined as half-open: the minimum is inclusive, while the maximum is exclusive. A value that exactly reaches the maximum wraps back to the minimum.

## Usage

### Standard Import
```ts
import { bigIntWrap, strictBigIntWrap } from "@js-augment/bigint";

bigIntWrap(110n, 0n, 100n);    // 10n (Wrap-around upwards)
bigIntWrap(-10n, 0n, 100n);    // 90n (automatic wrap-around backwards)
bigIntWrap(15n, 10n, 0n);      // 5n (automatically swaps min/max)

try {
  strictBigIntWrap(10n, 0n, 10n); // 0n (since maximum is exclusive)
  strictBigIntWrap(5n, 10n, 0n);  // Throws a RangeError!
} catch (e) {
  console.error(e.message);
}

// TypeScript Example
const largeIndex: bigint = 100000000000000000005n;
const wrapped = bigIntWrap(largeIndex, 0n, 100n); // 5n
```

### Global Registration
By using @js-augment/bigint/register-global.mjs, the functions are available via the global BigInt object:

```ts
import "@js-augment/bigint/register-global.mjs";

BigInt.wrap(105n, 0n, 100n);        // 5n
BigInt.Strict.wrap(105n, 0n, 100n); // 5n
```

## Behavior

| Input (value, min, max) | bigIntWrap | strictBigIntWrap | Explanation                           |
|-------------------------|:----------:|:----------------:|---------------------------------------|
| 10n, 0n, 100n           |    10n     |       10n        | Value within range                    |
| 110n, 0n, 100n          |    10n     |       10n        | Wrap-around upwards                   |
| -10n, 0n, 100n          |    90n     |       90n        | Wrap-around downwards                 |
| 100n, 0n, 100n          |     0n     |        0n        | Maximum is exclusive                  |
| 15n, 10n, 0n            |     5n     |      Error       | Swapping only allowed in lenient      |
| 110, 0n, 100n           |    null    |      Error       | Wrong type (number instead of bigint) |
| null, 0n, 100n          |    null    |      Error       | Wrong type                            |

The strict variants throw an error (TypeError or RangeError) if parameters are not bigint or if the range (min >= max) is logically invalid.