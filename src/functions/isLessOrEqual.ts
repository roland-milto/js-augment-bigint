// Import: Third-party functions.
import { isBigInt } from "@type-check/guards";

// Import: Self-created functions.
import { assertBigInt } from "../assertions.js";

/**
 * Checks if the provided value is a big integer and less than or equal to the specified threshold.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {unknown} value     - The value to be compared against the threshold.
 * @param   {unknown} threshold - The threshold to compare the value against.
 *
 * @returns {value is bigint}   - Returns `true` if the value is a big integer and <= threshold, otherwise `false`.
 *
 * @example
 * // If imported as 'BigInt': BigInt.isLessOrEqual(value, threshold);
 *
 * // true
 * isBigIntLessOrEqual(5n, 10n);
 *
 * // true (equal values return true)
 * isBigIntLessOrEqual(10n, 10n);
 *
 * // false (the threshold exceeded)
 * isBigIntLessOrEqual(15n, 10n);
 *
 * // false (lenient behavior for invalid types)
 * isBigIntLessOrEqual("5", 10n);
 */
export function isBigIntLessOrEqual(value: unknown, threshold: unknown): value is bigint
{
  if (!isBigInt(value) || !isBigInt(threshold)) {
    return false;
  }

  return value <= threshold;
}

/**
 * Strictly checks if the provided value is a big integer and less than or equal to the specified threshold.
 * Throws an error if the value or threshold is not a big integer.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {bigint}  value     - The big integer to be checked.
 * @param   {bigint}  threshold - The threshold to compare against.
 *
 * @returns {boolean}           - Returns `true` if the value is <= threshold, otherwise `false`.
 *
 * @throws  {TypeError}         - If the value or threshold is not a big integer.
 *
 * @example
 * // If imported as 'BigInt.Strict': BigInt.Strict.isLessOrEqual(value, threshold);
 *
 * // true
 * strictIsBigIntLessOrEqual(10n, 10n);
 *
 * // true
 * strictIsBigIntLessOrEqual(5n, 10n);
 *
 * // Throws TypeError: [BigInt.Strict.isLessOrEqual] "threshold" must be a bigint.
 * strictIsBigIntLessOrEqual(5n, "10" as any);
 *
 * // Throws TypeError: [BigInt.Strict.isLessOrEqual] "value" must be a bigint.
 * strictIsBigIntLessOrEqual(null as any, 10n);
 */
export function strictIsBigIntLessOrEqual(value: bigint, threshold: bigint): boolean
{
  assertBigInt(value, "value", "isLessOrEqual");
  assertBigInt(threshold, "threshold", "isLessOrEqual");

  return value <= threshold;
}