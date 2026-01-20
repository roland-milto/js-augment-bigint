// Import: Third-party functions.
import { isBigInt } from "@type-check/guards";

// Import: Self-created functions.
import { assertBigInt } from "../assertions.js";

/**
 * Checks if the provided value is a big integer and less than the specified threshold.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {unknown} value     - The value to be compared against the threshold.
 * @param   {unknown} threshold - The threshold to compare the value against.
 *
 * @returns {value is bigint}   - Returns `true` if the value is a big integer and less than the threshold, otherwise `false`.
 *
 * @example
 * // If imported as 'BigInt': BigInt.isLess(value, threshold);
 *
 * // true
 * isBigIntLess(5n, 10n);
 *
 * // false (equal values are not less)
 * isBigIntLess(10n, 10n);
 *
 * // false (the threshold exceeded)
 * isBigIntLess(15n, 10n);
 *
 * // false (lenient behavior for invalid types)
 * isBigIntLess("5", 10n);
 */
export function isBigIntLess(value: unknown, threshold: unknown): value is bigint
{
  if (!isBigInt(value) || !isBigInt(threshold)) {
    return false;
  }

  return value < threshold;
}

/**
 * Strictly checks if the provided value is a big integer and less than the specified threshold.
 * Throws an error if the value or threshold is not a big integer.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {bigint}  value     - The big integer to be checked.
 * @param   {bigint}  threshold - The threshold to compare against.
 *
 * @returns {boolean}           - Returns `true` if the value is less than the threshold, otherwise `false`.
 *
 * @throws  {TypeError}         - If the value or threshold is not a big integer.
 *
 * @example
 * // If imported as 'BigInt.Strict': BigInt.Strict.isLess(value, threshold);
 *
 * // true
 * strictIsBigIntLess(-10n, 0n);
 *
 * // false
 * strictIsBigIntLess(20n, 10n);
 *
 * // Throws TypeError: [BigInt.Strict.isLess] "threshold" must be a bigint.
 * strictIsBigIntLess(5n, null as any);
 *
 * // Throws TypeError: [BigInt.Strict.isLess] "value" must be a bigint.
 * strictIsBigIntLess(undefined as any, 10n);
 */
export function strictIsBigIntLess(value: bigint, threshold: bigint): boolean
{
  assertBigInt(value, "value", "isLess");
  assertBigInt(threshold, "threshold", "isLess");

  return value < threshold;
}