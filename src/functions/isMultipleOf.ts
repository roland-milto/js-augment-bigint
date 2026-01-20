// Import: Third-party functions.
import { isBigInt } from "@type-check/guards";

// Import: Self-created functions.
import { assertNonZero, assertBigInt } from "../assertions.js";
import { isBigIntNonZero } from "./isNonZero.js";

/**
 * Checks if the given value is a big integer and a multiple of the specified base.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {unknown} value   - The value to check.
 * @param   {bigint}  base    - The base value.
 *
 * @returns {value is bigint} - Returns `true` if the value is a big integer and a multiple of the base, otherwise `false`.
 *
 * @example
 * // If imported as 'BigInt': BigInt.isMultipleOf(value, base);
 *
 * // true (12n is 4n * 3n)
 * isBigIntMultipleOf(12n, 3n);
 *
 * // false
 * isBigIntMultipleOf(12n, 5n);
 *
 * // false (division by zero is not allowed)
 * isBigIntMultipleOf(12n, 0n);
 *
 * // false (lenient behavior for invalid types)
 * isBigIntMultipleOf("12", 3n);
 */
export function isBigIntMultipleOf(value: unknown, base: bigint): value is bigint
{
  if (!isBigInt(value) || !isBigIntNonZero(base)) {
    return false;
  }

  return value % base === 0n;
}

/**
 * Strictly determines if the given value is a big integer and a multiple of the specified base.
 * Throws an error if any parameter is not a big integer or if the base is zero.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {bigint}  value - The big integer to be checked.
 * @param   {bigint}  base  - The base to check against.
 *
 * @returns {boolean}       - Returns `true` if the value is a multiple of the base; otherwise, `false`.
 *
 * @throws  {TypeError}     - If any parameter is not a big integer.
 * @throws  {RangeError}    - If the base is zero.
 *
 * @example
 * // If imported as 'BigInt.Strict': BigInt.Strict.isMultipleOf(value, base);
 *
 * // true
 * strictIsBigIntMultipleOf(20n, 5n);
 *
 * // false
 * strictIsBigIntMultipleOf(20n, 3n);
 *
 * // Throws RangeError: [BigInt.Strict.isMultipleOf] "base" must not be zero.
 * strictIsBigIntMultipleOf(20n, 0n);
 *
 * // Throws TypeError: [BigInt.Strict.isMultipleOf] "value" must be a bigint.
 * strictIsBigIntMultipleOf(null as any, 5n);
 */
export function strictIsBigIntMultipleOf(value: bigint, base: bigint): boolean
{
  assertBigInt(value, "value", "isMultipleOf");
  assertNonZero(base, "base", "isMultipleOf");

  return value % base === 0n;
}