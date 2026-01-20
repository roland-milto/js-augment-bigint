# bigIntUnequals / strictBigIntUnequals

Checks if two `bigint` values are not equal.

## Use Case

These functions are used to ensure that two large integers are not identical.
This is important for validations where a new value must differ from the old one (e.g., updating cryptographic nonce's or large database offsets).

**Advantage of these functions:**
They provide a safe encapsulation of the inequality comparison (`!==`) including type checking for `bigint`.
This prevents logical errors caused by implicit type coercion or the accidental comparison of `bigint` with regular numbers (`number`), which in JavaScript always results in inequality but is often misunderstood.
- bigIntUnequals: It acts leniency. Since it is based on a strict comparison, it returns `true` if the values are different or the types do not match (e.g., `bigint` vs. `number`).
- strictBigIntUnequals: Enforces that both operands are valid `bigint` values. If a parameter is not a `bigint`, an error is thrown.

> **Note for TypeScript users:**
> These functions serve as logical checks for inequality within conditional blocks specifically for the `bigint` type.

## Usage

### Standard Import
```ts
import { bigIntUnequals, strictBigIntUnequals } from "@js-augment/bigint";

bigIntUnequals(42n, 43n);          // true
bigIntUnequals(10n, 10n);          // false
bigIntUnequals(42n, 42);           // true (different types are considered unequal)
bigIntUnequals(42n, "42");         // true (wrong type)

try {
  strictBigIntUnequals(10n, 20n);  // true
  strictBigIntUnequals(10n, "10" as any); // Throws a TypeError!
} catch (e) {
  console.error(e.message);
}

// TypeScript Example
const newId: bigint = 5000n;
const oldId: bigint = 4000n;

if (bigIntUnequals(newId, oldId)) {
  console.log("The BigInt ID has changed.");
}
```

### Global Registration
By using **@js-augment/bigint/register-global.mjs**, the functions are available via the global BigInt object:

```ts
import "@js-augment/bigint/register-global.mjs";

BigInt.unequals(1n, 2n);        // true
BigInt.Strict.unequals(1n, 1n); // false
```

## Behavior

| Input (value, other) | bigIntUnequals | strictBigIntUnequals | Explanation                         |
|----------------------|:--------------:|:--------------------:|-------------------------------------|
| 42n, 43n             |      true      |         true         | Different BigInt values             |
| 10n, 10n             |     false      |        false         | Identical BigInt values             |
| 42n, 42              |      true      |        Error         | Different types (bigint vs. number) |
| 42n, "42"            |      true      |        Error         | Different types (string)            |
| null, 5n             |      true      |        Error         | Wrong type                          |
| 0n, 0n               |     false      |        false         | Identical zero values               |

The strict variants throw a TypeError if either of the passed values is not a valid `bigint`.