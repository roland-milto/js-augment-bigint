# bigIntLerp / strictBigIntLerp

Performs linear interpolation (lerp) between two `bigint` values, treating the interpolation factor as a percentage.

## Use Case

These functions are used to proportionally calculate values between a start and end point. Since `bigint` does not support decimal places, an integer percentage (0n to 100n) is used here. This is ideal for animating large counters, progress calculations in high numerical ranges, or gradual approximation to target values.

**Advantage of these functions:**
They provide a type-safe mathematical formula for interpolating large integers without leaving the `bigint` range. Due to integer arithmetic, the calculation remains absolutely precise (within integer bounds).
- bigIntLerp: It acts leniency. If any parameter is not a valid `bigint`, it returns `null`. Extrapolation (values > 100n or < 0n) is supported.
- strictBigIntLerp: Enforces strict `bigint` types. If a parameter is not a `bigint` (e.g., a regular number or a string), the function throws an error (TypeError).

> **Note for Developers:**
> The `amount` factor is interpreted as a percentage. 0n corresponds to the start value, 50n to the midpoint, and 100n to the end value.

## Usage

### Standard Import
```ts
import { bigIntLerp, strictBigIntLerp } from "@js-augment/bigint";

bigIntLerp(0n, 100n, 50n);    // 50n (50% of the way)
bigIntLerp(10n, 20n, 10n);    // 11n (10% of the way)
bigIntLerp(0n, 100n, 150n);   // 150n (extrapolation: 150%)
bigIntLerp("0", 100n, 50n);   // null (wrong type)

try {
  strictBigIntLerp(0n, 100n, 50n); // 50n
  strictBigIntLerp(0, 100n, 50n);  // Throws a TypeError!
} catch (e) {
  console.error(e.message);
}

// TypeScript Example
const start: bigint = 1000n;
const end: bigint = 2000n;
const progress: bigint = 25n; // 25%
const current = bigIntLerp(start, end, progress); // 1250n
```

### Global Registration
By using @js-augment/bigint/register-global.mjs, the functions are available via the global BigInt object:

```ts
import "@js-augment/bigint/register-global.mjs";

BigInt.lerp(0n, 10n, 50n);        // 5n
BigInt.Strict.lerp(0n, 10n, 50n); // 5n
```

## Behavior

| Input (start, end, amount) | bigIntLerp | strictBigIntLerp | Explanation                           |
|----------------------------|:----------:|:----------------:|---------------------------------------|
| 0n, 100n, 50n              |    50n     |       50n        | Exactly in the middle (50%)           |
| 10n, 20n, 0n               |    10n     |       10n        | Start value (0%)                      |
| 10n, 20n, 100n             |    20n     |       20n        | End value (100%)                      |
| 0n, 100n, 150n             |    150n    |       150n       | Extrapolation (150%)                  |
| 0, 100n, 50n               |    null    |      Error       | Wrong type (number instead of bigint) |
| null, 100n, 50n            |    null    |      Error       | Wrong type                            |
| 0n, 100n, 50               |    null    |      Error       | Factor has wrong type (number)        |

The strict variants throw a TypeError if any of the passed parameters is not a valid bigint type.