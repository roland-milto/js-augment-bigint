# isBigIntPrime / strictIsBigIntPrime

Checks if a `bigint` value is a prime number (a natural number greater than 1n that has no positive divisors other than 1n and itself).

## Use Case

These functions are used to identify prime numbers in high numerical ranges. This is particularly important for cryptographic procedures (like RSA), mathematical primality tests, or specific algorithms in computer science that operate with BigInts.

**Advantage of these functions:**
They implement a primality test optimized for large integers (including 6k ± 1 optimization), which is significantly more efficient than simple divisibility checks. Additionally, edge cases like 0n, 1n, or negative BigInts are handled mathematically correctly.
- isBigIntPrime: It acts leniency. If the value is not a `bigint`, it simply returns false.
- strictIsBigIntPrime: Enforces the `bigint` type. If an incorrect type (e.g., a string or a regular number) is passed, the function throws an error (TypeError).

> **Note for TypeScript users:**
> Both functions act as **Type Guards**, narrowing the variable type to `bigint` within conditional blocks.

## Usage

### Standard Import
```ts
import { isBigIntPrime, strictIsBigIntPrime } from "@js-augment/bigint";

isBigIntPrime(2n);                // true (smallest prime)
isBigIntPrime(13n);               // true
isBigIntPrime(1n);                // false (1n is not prime)
isBigIntPrime(13);                // false (wrong type: number instead of bigint)

try {
  strictIsBigIntPrime(17n);       // true
  strictIsBigIntPrime("17");      // Throws a TypeError!
} catch (e) {
  console.error(e.message);
}

// TypeScript Example
const bigValue: unknown = 19n;

if (isBigIntPrime(bigValue)) {
  // bigValue is narrowed to 'bigint' here
  console.log(`${bigValue}n is a prime number.`);
}
```

### Global Registration
By using @js-augment/bigint/register-global.mjs, the functions are available via the global BigInt object:

```ts
import "@js-augment/bigint/register-global.mjs";

BigInt.isPrime(11n);        // true
BigInt.Strict.isPrime(4n);  // false
```

## Behavior

| Input | isBigIntPrime | strictIsBigIntPrime | Explanation                     |
|-------|:-------------:|:-------------------:|---------------------------------|
| 2n    |     true      |        true         | Smallest prime number           |
| 13n   |     true      |        true         | Valid prime number              |
| 1n    |     false     |        false        | 1n is not a prime               |
| 0n    |     false     |        false        | 0n is not a prime               |
| -7n   |     false     |        false        | Negative BigInts are not primes |
| 4n    |     false     |        false        | Even BigInts > 2n               |
| 13    |     false     |        Error        | Wrong type (number)             |
| "13"  |     false     |        Error        | Wrong type (string)             |
| null  |     false     |        Error        | Wrong type                      |

The strict variants throw a TypeError if the passed value is not a valid bigint type.