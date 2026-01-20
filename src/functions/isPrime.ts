// Import: Third-party functions.
import { isBigInt } from "@type-check/guards";

// Import: Self-created functions.
import { assertBigInt } from "../assertions.js";

/**
 * Core logic to determine if a big integer is a prime big integer.
 * A prime big integer is a natural big integer greater than 1 that has no positive divisors other than 1 and itself.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {bigint}  value - The big integer to be checked.
 *
 * @returns {boolean}       - Returns `true` if the value is prime, otherwise `false`.
 */
function _isPrime(value: bigint): boolean
{
  // Everything less than 2 is not prime.
  if (value < 2n) {
    return false;
  }

  // 2 and 3 are prime.
  if (value === 2n || value === 3n) {
    return true;
  }

  // Eliminate even big integers and multiples of 3.
  if (value % 2n === 0n || value % 3n === 0n) {
    return false;
  }

  // Optimized loop: 6k ± 1 optimization.
  for (let i: bigint = 5n; i * i <= value; i += 6n)
  {
    if (value % i === 0n || value % (i + 2n) === 0n) {
      return false;
    }
  }

  return true;
}

/**
 * Checks if the given value is a prime big integer.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {unknown} value - The value to check.
 *
 * @returns {value is bigint} Returns `true` if the value is a prime big integer, otherwise `false`.
 *
 * @example
 * // If imported as 'BigInt': BigInt.isPrime(value);
 *
 * // true (the smallest prime big integer)
 * isBigIntPrime(2n);
 *
 * // true
 * isBigIntPrime(7n);
 *
 * // false (1 is not prime)
 * isBigIntPrime(1n);
 *
 * // false (lenient behavior for non-bigint types)
 * isBigIntPrime(7);
 */
export function isBigIntPrime(value: unknown): value is bigint
{
  if (!isBigInt(value)) {
    return false;
  }

  return _isPrime(value);
}

/**
 * Strictly determines if the given value is a prime big integer.
 * Throws an error if the value is not a big integer.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {bigint}  value - The big integer to be checked.
 *
 * @returns {boolean}       - Returns `true` if the value is a prime big integer; otherwise, `false`.
 *
 * @throws  {TypeError}     - If the value is not a big integer.
 *
 * @example
 * // If imported as 'BigInt.Strict': BigInt.Strict.isPrime(value);
 *
 * // true
 * strictIsBigIntPrime(13n);
 *
 * // false (even big integer > 2)
 * strictIsBigIntPrime(100n);
 *
 * // Throws TypeError: [BigInt.Strict.isPrime] "value" must be a big integer.
 * strictIsBigIntPrime(13 as any);
 *
 * // Throws TypeError: [BigInt.Strict.isPrime] "value" must be a big integer.
 * strictIsBigIntPrime("13" as any);
 */
export function strictIsBigIntPrime(value: bigint): boolean
{
  assertBigInt(value, "value", "isPrime");

  return _isPrime(value);
}