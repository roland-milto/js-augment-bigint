# isBigInt

Checks if a value is of type `bigint`.

## Use Case

This function serves as a fundamental Type Guard to ensure that a value is a large integer (`bigint`).
This is necessary because JavaScript does not allow mixing `number` and `bigint` types in operations and requires explicit type validation.

**Advantage of this function:**
It provides a clean Type Guard interface for TypeScript that goes beyond a simple `typeof` check, automatically narrowing the type within conditional blocks.

> **Note for TypeScript users:**
> This function acts as a **Type Guard**, narrowing the variable type to `bigint` within conditional blocks.

## Usage

### Standard Import
```ts
import { isBigInt } from "@js-augment/bigint";

isBigInt(10n);         // true
isBigInt(10);          // false (regular numbers are not BigInts)
isBigInt("10");        // false (no automatic conversion)

// TypeScript Example
const value: unknown = BigInt(100);

if (isBigInt(value)) {
  // value is narrowed to 'bigint' here
  console.log(value + 1n);
}
```

### Global Registration
By using @js-augment/bigint/register-global.mjs, the function is available via the global BigInt object:

```ts
import "@js-augment/bigint/register-global.mjs";

BigInt.isBigInt(100n); // true
```

## Behavior

| Input     | Output | Explanation                  |
|-----------|:------:|------------------------------|
| 10n       |  true  | Valid BigInt                 |
| 0n        |  true  | BigInt zero                  |
| 10        | false  | Regular number (number type) |
| "10n"     | false  | String is not a BigInt       |
| null      | false  | Wrong type                   |
| undefined | false  | Wrong type                   |
| {}        | false  | Object is not a BigInt       |