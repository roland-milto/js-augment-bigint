// Import: Third-party functions.
import { isBigInt } from "@type-check/guards";

// Import: Self-created functions.
import { assertBigInt } from "../assertions.js";

/**
 * Checks if the given value is an even bigint.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {unknown}  value  - The value to check.
 *
 * @returns {value is bigint} - Returns `true` if the value is an even bigint, otherwise `false`.
 *
 * @example
 * // If imported as 'BigInt': BigInt.isEven(value);
 *
 * // true
 * isBigIntEven(4n);
 *
 * // true (negative even big integer)
 * isBigIntEven(-2n);
 *
 * // false (odd bigint)
 * isBigIntEven(7n);
 *
 * // false (lenient behavior for invalid types)
 * isBigIntEven(4);
 */
export function isBigIntEven(value: unknown): value is bigint
{
  if (!isBigInt(value)) {
    return false;
  }

  return value % 2n === 0n;
}

/**
 * Strictly determines if the given value is an even bigint.
 * Throws an error if the value is not a bigint.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {bigint}  value - The bigint to be checked.
 *
 * @returns {boolean}       - Returns `true` if the value is even; otherwise, `false`.
 *
 * @throws  {TypeError}     - If the value is not a bigint.
 *
 * @example
 * // If imported as 'BigInt.Strict': BigInt.Strict.isEven(value);
 *
 * // true
 * strictIsBigIntEven(10n);
 *
 * // false
 * strictIsBigIntEven(3n);
 *
 * // Throws TypeError: [BigInt.Strict.isEven] "value" must be a bigint.
 * strictIsBigIntEven(10 as any);
 */
export function strictIsBigIntEven(value: bigint): boolean
{
  assertBigInt(value, "value", "isEven");

  return value % 2n === 0n;
}