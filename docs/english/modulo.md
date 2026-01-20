# bigIntModulo / strictBigIntModulo

Calculates the remainder of a division operation (modulo) for big integers.

## Use Case

These functions are used to determine what remains after dividing one BigInt by another.
Typical use cases include cryptographic algorithms, working with cyclic buffers in high numerical ranges, or distributing elements into fixed groups in extremely large datasets.

**Advantage of these functions:**
They provide a safe encapsulation of the `%` operator for `bigint` and actively prevent errors caused by division by zero. Since `NaN` does not exist for the `bigint` type, these functions offer consistent error handling.
- bigIntModulo: It acts leniency. If the input values are not valid BigInts or the divisor is zero, it returns `null`.
- strictBigIntModulo: Enforces strict `bigint` types. If a parameter is not a `bigint` or the divisor is zero, the function throws an error (TypeError or RangeError).

> **Note for Developers:**
> Mathematically, division by zero is undefined. These functions ensure that this case is handled and return `null` in lenient mode.

## Usage

### Standard Import
```ts
import { bigIntModulo, strictBigIntModulo } from "@js-augment/bigint";

bigIntModulo(10n, 3n);         // 1n (since 10 = 3 * 3 + 1)
bigIntModulo(10n, 2n);         // 0n
bigIntModulo(7n, 0n);          // null (prevents division by zero)
bigIntModulo("10" as any, 3n); // null (wrong type)

try {
  strictBigIntModulo(10n, 3n);   // 1n
  strictIntModulo(10n, 0n);      // Throws a RangeError!
} catch (e) {
  console.error(e.message);
}

// TypeScript Example
const items = 100000000000000000000n;
const groupSize = 3n;
const remainder = bigIntModulo(items, groupSize); // 1n
```

### Global Registration
By using @js-augment/bigint/register-global.mjs, the functions are available via the global BigInt object:

```ts
import "@js-augment/bigint/register-global.mjs";

BigInt.modulo(10n, 3n);        // 1n
BigInt.Strict.modulo(10n, 3n); // 1n
```

## Behavior

| Input (value, divisor) | bigIntModulo | strictBigIntModulo | Explanation                                     |
|------------------------|:------------:|:------------------:|-------------------------------------------------|
| 10n, 3n                |      1n      |         1n         | Remainder is 1n                                 |
| 10n, 2n                |      0n      |         0n         | No remainder                                    |
| -10n, 3n               |     -1n      |        -1n         | Negative dividend results in negative remainder |
| 7n, 0n                 |     null     |       Error        | Division by zero is not allowed                 |
| 10, 3n                 |     null     |       Error        | Wrong type (number instead of bigint)           |
| "10", 3n               |     null     |       Error        | Wrong type (string)                             |
| null, 2n               |     null     |       Error        | Wrong type                                      |

The strict variants throw an error if parameters are not of the type `bigint` or if the divisor is zero.