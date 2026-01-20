# hasBigInt / strictHasBigInt

Checks if the digit sequence of a `bigint` value contains a specific digit or substring.

## Use Case

These functions are useful for searching extremely large integers for specific patterns or sequences without having to manually convert the number into a string. This is helpful for validating large IDs, cryptographic keys, or serialized data.

**Advantage of these functions:**
They allow for intuitive searching within `bigint` values by safely handling the conversion to strings internally.
- hasBigInt: It acts leniency. If the initial value is not a `bigint` or the search term is neither a `bigint` nor a string, it returns `false`.
- strictHasBigInt: Enforces that the value to be checked is of type `bigint`. If the search term is an invalid type (e.g., `null` or an object), it throws an error (TypeError).

> **Note for TypeScript users:**
> The `hasBigInt` function acts as a **Type Guard**, narrowing the variable type to `bigint` within conditional blocks.

## Usage

### Standard Import
```ts
import { hasBigInt, strictHasBigInt } from "@js-augment/bigint";

hasBigInt(123478n, 7n);       // true (contains digit 7)
hasBigInt(123456n, "45");     // true (contains sequence "45")
hasBigInt("123", 1n);         // false (initial value is not a bigint type)

try {
  strictHasBigInt(98765n, 87n); // true
  strictBigIntHasBigInt(100n, null as any); // Throws a TypeError!
} catch (e) {
  console.error(e.message);
}

// TypeScript Example
const bigId: unknown = 500201n;

if (hasBigInt(bigId, "20")) {
  // bigId is narrowed to 'bigint' here
  console.log("The BigInt ID contains the sequence '20'.");
}
```

### Global Registration
By using @js-augment/bigint/register-global.mjs, the functions are available via the global BigInt object:

```ts
import "@js-augment/bigint/register-global.mjs";

BigInt.hasBigInt(123n, 2n);        // true
BigInt.Strict.hasBigInt(123n, 4n); // false
```

## Behavior

| Input (value, has) | hasBigInt | strictHasBigInt | Explanation                        |
|--------------------|:---------:|:---------------:|------------------------------------|
| 12345n, 34n        |   true    |      true       | Substring as BigInt found          |
| 12345n, "45"       |   true    |      true       | Substring as string found          |
| 12345n, 9n         |   false   |      false      | Digit not present                  |
| 12345n, 123        |   false   |      Error      | Search term is number (wrong type) |
| "123n", 2n         |   false   |      Error      | Value is not a bigint              |
| 123n, null         |   false   |      Error      | Search term has wrong type         |
| null, 1n           |   false   |      Error      | Wrong type                         |

The strict variants throw a TypeError if the passed value is not a bigint or if the search term is not a valid type (bigint or string).