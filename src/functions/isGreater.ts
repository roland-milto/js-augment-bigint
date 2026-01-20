// Import: Third-party functions.
import { isBigInt } from "@type-check/guards";

// Import: Self-created functions.
import { assertBigInt } from "../assertions.js";

/**
 * Checks if the provided value is a big integer and greater than the specified threshold.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {unknown} value     - The value to be compared against the threshold.
 * @param   {unknown} threshold - The threshold to compare the value against.
 *
 * @returns {value is bigint}   - Returns `true` if the value is a big integer and greater than the threshold, otherwise `false`.
 *
 * @example
 * // If imported as 'BigInt': BigInt.isGreater(value, threshold);
 *
 * // true
 * isBigIntGreater(10n, 5n);
 *
 * // false (equal values are not greater)
 * isBigIntGreater(10n, 10n);
 *
 * // false (the threshold not reached)
 * isBigIntGreater(5n, 10n);
 *
 * // false (lenient behavior for invalid types)
 * isBigIntGreater("10", 5n);
 */
export function isBigIntGreater(value: unknown, threshold: unknown): value is bigint
{
  if (!isBigInt(value) || !isBigInt(threshold)) {
    return false;
  }

  return value > threshold;
}

/**
 * Strictly checks if the provided value is a big integer and greater than the specified threshold.
 * Throws an error if the value or threshold is not a big integer.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {bigint}  value     - The value to be checked.
 * @param   {bigint}  threshold - The threshold to compare against.
 *
 * @returns {boolean}           - Returns `true` if the value is greater than the threshold, otherwise `false`.
 *
 * @throws  {TypeError}         - If the value or threshold is not a big integer.
 *
 * @example
 * // If imported as 'BigInt.Strict': BigInt.Strict.isGreater(value, threshold);
 *
 * // true
 * strictIsBigIntGreater(100n, 50n);
 *
 * // false
 * strictIsBigIntGreater(-5n, 0n);
 *
 * // Throws TypeError: [BigInt.Strict.isGreater] "threshold" must be a bigint.
 * strictIsBigIntGreater(10n, "5" as any);
 *
 * // Throws TypeError: [BigInt.Strict.isGreater] "value" must be a bigint.
 * strictIsBigIntGreater(undefined as any, 5n);
 */
export function strictIsBigIntGreater(value: bigint, threshold: bigint): boolean
{
  assertBigInt(value, "value", "isGreater");
  assertBigInt(threshold, "threshold", "isGreater");

  return value > threshold;
}