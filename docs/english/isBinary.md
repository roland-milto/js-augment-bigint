# isBigIntBinary / strictIsBigIntBinary

Checks if a value is a valid binary string (base 2).

## Use Case

These functions are used to validate binary strings intended for conversion into `bigint` values. This is particularly useful when handling bitmasks, cryptographic keys, or low-level data formats represented as text.

**Advantage of these functions:**
They provide optimized validation that recognizes binary digits (0 and 1) as well as the optional `0b` or `0B` prefixes. Due to internal whitespace checks without additional memory allocation, they are highly performant.
- isBigIntBinary: Accepts binary strings with or without a prefix.
- strictIsBigIntBinary: Enforces that the input value is a string. If any other type is passed, the function throws an error (TypeError).

> **Note for TypeScript users:**
> Both functions act as **Type Guards**, narrowing the variable type to string within conditional blocks.

## Usage

### Standard Import
```ts
import { isBigIntBinary, strictIsBigIntBinary } from "@js-augment/bigint";

isBigIntBinary("1010");          // true
isBigIntBinary("0b1010");        // true
isBigIntBinary("1020");          // false (invalid digit '2')

try {
  strictIsBigIntBinary("1101");  // true
  strictIsBigIntBinary(1010n);   // Throws a TypeError (expects string)!
} catch (e) {
  console.error(e.message);
}

// TypeScript Example
const input: unknown = "0b1111";

if (isBigIntBinary(input)) {
  // input is narrowed to 'string' here
  const value = BigInt(input);
}
```

### Global Registration
By using @js-augment/bigint/register-global.mjs, the functions are available via the global BigInt object:

```ts
import "@js-augment/bigint/register-global.mjs";

BigInt.isBinary("101");        // true
BigInt.Strict.isBinary("101"); // true
```

## Behavior

| Input    | isBigIntBinary | strictIsBigIntBinary | Explanation                           |
|----------|:--------------:|:--------------------:|---------------------------------------|
| "0b1010" |      true      |         true         | Valid with prefix                     |
| "1010"   |      true      |         true         | Valid without prefix                  |
| "0B11"   |      true      |         true         | Uppercase prefix allowed              |
| "1020"   |     false      |        false         | Invalid digit for base 2              |
| " 1010 " |     false      |        false         | Whitespace is rejected                |
| ""       |     false      |        false         | Empty string                          |
| 1010     |     false      |        Error         | Wrong type (number)                   |
| 1010n    |     false      |        Error         | Wrong type (bigint instead of string) |
| null     |     false      |        Error         | Wrong type                            |

The strict variants throw a TypeError if the passed value is not a valid type (string).