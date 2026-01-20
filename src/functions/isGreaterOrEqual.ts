// Import: Third-party functions.
import { isBigInt } from "@type-check/guards";

// Import: Self-created functions.
import { assertBigInt } from "../assertions.js";

/**
 * Checks if the provided value is a big integer and greater than or equal to the specified threshold.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {unknown} value     - The value to be compared against the threshold.
 * @param   {unknown} threshold - The threshold to compare the value against.
 *
 * @returns {value is bigint}   - Returns `true` if the value is a big integer and >= threshold, otherwise `false`.
 *
 * @example
 * // If imported as 'BigInt': BigInt.isGreaterOrEqual(value, threshold);
 *
 * // true
 * isBigIntGreaterOrEqual(10n, 5n);
 *
 * // true (equal values return true)
 * isBigIntGreaterOrEqual(10n, 10n);
 *
 * // false
 * isBigIntGreaterOrEqual(5n, 10n);
 *
 * // false (lenient behavior for invalid types)
 * isBigIntGreaterOrEqual("10", 10n);
 */
export function isBigIntGreaterOrEqual(value: unknown, threshold: unknown): value is bigint
{
  if (!isBigInt(value) || !isBigInt(threshold)) {
    return false;
  }

  return value >= threshold;
}

/**
 * Strictly checks if the provided value is a big integer and greater than or equal to the specified threshold.
 * Throws an error if the value or threshold is not a big integer.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {bigint}  value     - The value to be checked.
 * @param   {bigint}  threshold - The threshold to compare against.
 *
 * @returns {boolean}           - Returns `true` if the value is >= threshold, otherwise `false`.
 *
 * @throws  {TypeError}         - If the value or threshold is not a big integer.
 *
 * @example
 * // If imported as 'BigInt.Strict': BigInt.Strict.isGreaterOrEqual(value, threshold);
 *
 * // true
 * strictIsBigIntGreaterOrEqual(10n, 10n);
 *
 * // true
 * strictIsBigIntGreaterOrEqual(20n, 10n);
 *
 * // Throws TypeError: [BigInt.Strict.isGreaterOrEqual] "threshold" must be a bigint.
 * strictIsBigIntGreaterOrEqual(10n, null as any);
 *
 * // Throws TypeError: [BigInt.Strict.isGreaterOrEqual] "value" must be a bigint.
 * strictIsBigIntGreaterOrEqual(10 as any, 10n);
 */
export function strictIsBigIntGreaterOrEqual(value: bigint, threshold: bigint): boolean
{
  assertBigInt(value, "value", "isGreaterOrEqual");
  assertBigInt(threshold, "threshold", "isGreaterOrEqual");

  return value >= threshold;
}