# isBigIntOctal / strictIsBigIntOctal

Checks if a value is a valid octal string (base 8) that can be interpreted as a large integer.

## Use Case

These functions are used to validate octal strings before they are converted using `BigInt()`.
This is particularly useful for processing file permissions (Unix format), low-level data flags, or specific configuration formats.

**Advantage of these functions:**
They ensure that the format, including the required prefix (`0o` or `0O`), is correctly followed and optionally support a sign (`+` or `-`).
With an integrated length check (max 512 characters) and strict rejection of whitespace, they provide robust validation for external inputs.
- isBigIntOctal: It acts leniency. If the value is not a string or the format is incorrect, it returns `false`.
- strictIsBigIntOctal: Enforces the string type. If any other type is passed (e.g., an actual number or `null`), the function throws an error (TypeError).

> **Note for TypeScript users:**
> Both functions act as **Type Guards**, narrowing the variable type to string within conditional blocks.

## Usage

### Standard Import
```ts
import { isBigIntOctal, strictIsBigIntOctal } from "@js-augment/bigint";

isBigIntOctal("0o123");          // true
isBigIntOctal("+0O755");        // true (signed and case-insensitive)
isBigIntOctal("0o128");          // false (invalid digit '8')

try {
  strictIsBigIntOctal("0o777");  // true
  strictIsBigIntOctal(0o777);    // Throws a TypeError (expects string)!
} catch (e) {
  console.error(e.message);
}

// TypeScript Example
const input: unknown = "0o644";

if (isBigIntOctal(input)) {
  // input is narrowed to 'string' here
  const permissions = BigInt(input);
}
```

### Global Registration
By using @js-augment/bigint/register-global.mjs, the functions are available via the global BigInt object:

```ts
import "@js-augment/bigint/register-global.mjs";

BigInt.isOctal("0o123");        // true
BigInt.Strict.isOctal("0o123"); // true
```

## Behavior

| Input     | isBigIntOctal | strictIsBigIntOctal | Explanation                     |
|-----------|:-------------:|:-------------------:|---------------------------------|
| "0o123"   |     true      |        true         | Valid octal string              |
| "+0o755"  |     true      |        true         | Positive octal string with sign |
| "-0o10"   |     true      |        true         | Negative octal string           |
| "0o128"   |     false     |        false        | Invalid digit for base 8 (8)    |
| "123"     |     false     |        false        | Invalid (missing 0o prefix)     |
| " 0o123 " |     false     |        false        | Whitespace is rejected          |
| 0o123     |     false     |        Error        | Wrong type (number)             |
| null      |     false     |        Error        | Wrong type                      |

The strict variants throw a TypeError if the passed value is not a valid type (string).