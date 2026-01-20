# isBigIntIn / strictIsBigIntIn

Checks if a `bigint` value is present in a provided array of big integers.

## Use Case

These functions are ideal for validating whether a large integer is part of an allowed set (whitelist). This is commonly used for checking database IDs, specific bitmasks, or status codes in high numerical ranges.

**Advantage of these functions:**
They combine type checking and inclusion verification into one safe call. This prevents logical errors that can occur when accidentally mixing `number` and `bigint` within arrays (since `[10n].includes(10)` returns `false` in JavaScript).
- isBigIntIn: Acts leniency. If the value is not a `bigint` or the list is not an array, it simply returns `false`.
- strictIsBigIntIn: Enforces strict types. If the value is not a `bigint` or the list is not an array, the function throws an error (TypeError).

> **Note for TypeScript users:**
> Both functions act as **Type Guards**, narrowing the variable type to `bigint` within conditional blocks.

## Usage

### Standard Import
```ts
import { isBigIntIn, strictIsBigIntIn } from "@js-augment/bigint";

const allowedIds = [100n, 200n, 300n];

isBigIntIn(100n, allowedIds);      // true
isBigIntIn(150n, allowedIds);      // false
isBigIntIn("100", allowedIds);     // false (wrong type)

try {
  strictIsBigIntIn(100n, allowedIds); // true
  strictIsBigIntIn(100n, "100, 200" as any); // Throws a TypeError!
} catch (e) {
  console.error(e.message);
}

// TypeScript Example
const input: unknown = 300n;

if (isBigIntIn(input, allowedIds)) {
  // input is narrowed to 'bigint' here
  console.log(`ID ${input}n is authorized.`);
}
```

### Global Registration
By using @js-augment/bigint/register-global.mjs, the functions are available via the global BigInt object:

```ts
import "@js-augment/bigint/register-global.mjs";

BigInt.isIn(1n, [1n, 2n, 3n]);        // true
BigInt.Strict.isIn(5n, [1n, 2n, 3n]); // false
```

## Behavior

| Input (value, list) | isBigIntIn | strictIsBigIntIn | Explanation                           |
|---------------------|:----------:|:----------------:|---------------------------------------|
| 10n, [10n, 20n]     |    true    |       true       | Value exists in the array             |
| 15n, [10n, 20n]     |   false    |      false       | Value does not exist in the array     |
| 10, [10n, 20n]      |   false    |      Error       | Wrong type (number instead of bigint) |
| "10", [10n]         |   false    |      Error       | Wrong type (string)                   |
| 10n, "10, 20"       |   false    |      Error       | List is not an array                  |
| null, [1n]          |   false    |      Error       | Wrong type                            |
| 1n, undefined       |   false    |      Error       | List is missing                       |

The strict variants throw a TypeError if the passed value is not a `bigint` or the list is not an array.