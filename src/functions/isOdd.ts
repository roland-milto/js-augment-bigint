// Import: Third-party functions.
import { isBigInt } from "@type-check/guards";

// Import: Self-created functions.
import { assertBigInt } from "../assertions.js";

/**
 * Checks if the given value is an odd big integer.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {unknown}   value - The value to check.
 *
 * @returns {value is bigint} - Returns `true` if the value is an odd big integer, otherwise `false`.
 *
 * @example
 * // If imported as 'BigInt': BigInt.isOdd(value);
 *
 * // true
 * isBigIntOdd(5n);
 *
 * // true (negative odd big integers)
 * isBigIntOdd(-3n);
 *
 * // false (even big integer)
 * isBigIntOdd(2n);
 *
 * // false (lenient behavior for non-bigint types)
 * isBigIntOdd(5);
 */
export function isBigIntOdd(value: unknown): value is bigint
{
  if (!isBigInt(value)) {
    return false;
  }

  return value % 2n === 1n;
}

/**
 * Strictly determines if the given value is an odd big integer.
 * Throws an error if the value is not a big integer.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {bigint}  value - The big integer to be checked.
 *
 * @returns {boolean}       - Returns `true` if the value is odd; otherwise, `false`.
 *
 * @throws  {TypeError}     - If the value is not a big integer.
 *
 * @example
 * // If imported as 'BigInt.Strict': BigInt.Strict.isOdd(value);
 *
 * // true
 * strictIsBigIntOdd(7n);
 *
 * // false
 * strictIsBigIntOdd(8n);
 *
 * // Throws TypeError: [BigInt.Strict.isOdd] "value" must be a big integer.
 * strictIsBigIntOdd(3 as any);
 *
 * // Throws TypeError: [BigInt.Strict.isOdd] "value" must be a big integer.
 * strictIsBigIntOdd("5" as any);
 */
export function strictIsBigIntOdd(value: bigint): boolean
{
  assertBigInt(value, "value", "isOdd");

  return value % 2n === 1n;
}