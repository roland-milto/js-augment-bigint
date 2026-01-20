# isBigIntHexadecimal / strictIsBigIntHexadecimal

Checks if a value is a valid hexadecimal string (base 16) that can be interpreted as a large integer.

## Use Case

These functions are ideal for validating hexadecimal strings before they are converted using `BigInt()`. This is frequently required when processing memory addresses, cryptographic hashes, or hardware IDs.

**Advantage of these functions:**
They enforce the correct format including the required prefix (`0x` or `0X`) and optionally support a sign (`+` or `-`). With an integrated length check (max 512 characters) and the rejection of whitespace, they provide protection against extremely long inputs and formatting errors.
- isBigIntHexadecimal: It acts leniency. If the value is not a string or the format is incorrect, it returns `false`.
- strictIsBigIntHexadecimal: Enforces the string type. If any other type is passed, the function throws an error (TypeError).

> **Note for TypeScript users:**
> Both functions act as **Type Guards**, narrowing the variable type to string within conditional blocks.

## Usage

### Standard Import
```ts
import { isBigIntHexadecimal, strictIsBigIntHexadecimal } from "@js-augment/bigint";

isBigIntHexadecimal("0x1A2B");     // true
isBigIntHexadecimal("-0Xff");      // true (signed and case-insensitive)
isBigIntHexadecimal("1A2B");       // false (prefix '0x' is mandatory)

try {
  strictIsBigIntHexadecimal("0xABC"); // true
  strictIsBigIntHexadecimal(0xFF);    // Throws a TypeError (expects string)!
} catch (e) {
  console.error(e.message);
}

// TypeScript Example
const hexInput: unknown = "0xdeadbeef";

if (isBigIntHexadecimal(hexInput)) {
  // hexInput is narrowed to 'string' here
  const value = BigInt(hexInput);
}
```

### Global Registration
By using @js-augment/bigint/register-global.mjs, the functions are available via the global BigInt object:

```ts
import "@js-augment/bigint/register-global.mjs";

BigInt.isHexadecimal("0x123");        // true
BigInt.Strict.isHexadecimal("0x123"); // true
```

## Behavior

| Input    | isBigIntHexadecimal | strictIsBigIntHexadecimal | Explanation                            |
|----------|:-------------------:|:-------------------------:|----------------------------------------|
| "0x1A2B" |        true         |           true            | Valid hex string                       |
| "-0Xff"  |        true         |           true            | Negative hex string                    |
| "+0x10"  |        true         |           true            | Positive hex string with explicit plus |
| "1A2B"   |        false        |           false           | Invalid (missing 0x prefix)            |
| "0xG123" |        false        |           false           | Invalid character (G)                  |
| " 0x1A " |        false        |           false           | Whitespace is rejected                 |
| 0xFF     |        false        |           Error           | Wrong type (number)                    |
| null     |        false        |           Error           | Wrong type                             |

The strict variants throw a TypeError if the passed value is not a valid type (string).