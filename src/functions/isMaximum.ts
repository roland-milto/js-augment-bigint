// Import: Third-party functions.
import { isBigInt } from "@type-check/guards";

// Import: Self-created functions.
import { assertBigInt } from "../assertions.js";

/**
 * Checks if the given value is a big integer and equals or is fewer than the maximum value provided.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {unknown} value   - The value to be checked.
 * @param   {bigint}  maximum - The maximum value to compare against.
 *
 * @returns {value is bigint} - Returns `true` if the value is a big integer and does not exceed the maximum, otherwise `false`.
 *
 * @example
 * // If imported as 'BigInt': BigInt.isMaximum(value, maximum);
 *
 * // true (value is equal to maximum)
 * isBigIntMaximum(100n, 100n);
 *
 * // true (value is below maximum)
 * isBigIntMaximum(50n, 100n);
 *
 * // false (value exceeds maximum)
 * isBigIntMaximum(101n, 100n);
 *
 * // false (lenient behavior for invalid types)
 * isBigIntMaximum("50", 100n);
 */
export function isBigIntMaximum(value: unknown, maximum: bigint): value is bigint
{
  if (!isBigInt(value) || !isBigInt(maximum)) {
    return false;
  }

  return value <= maximum;
}

/**
 * Determines if the given value is a big integer and strictly less than or equal to the specified maximum.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {bigint}  value   - The value to be checked.
 * @param   {bigint}  maximum - The maximum value to compare against.
 *
 * @returns {boolean}         - Returns `true` if the value is a big integer and less than or equal to the maximum,
 *                            otherwise `false`.
 *
 * @throws  {TypeError}       - If the value or maximum is not a big integer.
 *
 * @example
 * // If imported as 'BigInt.Strict': BigInt.Strict.isMaximum(value, maximum);
 *
 * // true
 * strictIsBigIntMaximum(50n, 100n);
 *
 * // true
 * strictIsBigIntMaximum(100n, 100n);
 *
 * // false
 * strictIsBigIntMaximum(150n, 100n);
 *
 * // Throws TypeError: [BigInt.Strict.isMaximum] "value" must be a bigint.
 * strictIsBigIntMaximum(null as any, 100n);
 */
export function strictIsBigIntMaximum(value: bigint, maximum: bigint): boolean
{
  assertBigInt(value, "value", "isMaximum");
  assertBigInt(maximum, "maximum", "isMaximum");

  return value <= maximum;
}