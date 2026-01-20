// Import: Third-party functions.
import { isBigInt } from "@type-check/guards";

// Import: Self-created functions.
import { assertBigInt } from "../assertions.js";

/**
 * Checks if the given value is a big integer and is greater than or equal to the specified minimum value.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {unknown} value   - The value to check.
 * @param   {bigint}  minimum - The minimum value to compare against.
 *
 * @returns {value is bigint} - Returns `true` if the value is a big integer and is greater than or equal to the minimum,
 *                            otherwise `false`.
 *
 * @example
 * // If imported as 'BigInt': BigInt.isMinimum(value, minimum);
 *
 * // true (value is equal to the minimum)
 * isBigIntMinimum(10n, 10n);
 *
 * // true (value is above the minimum)
 * isBigIntMinimum(15n, 10n);
 *
 * // false (value is below the minimum)
 * isBigIntMinimum(5n, 10n);
 *
 * // false (lenient behavior for invalid types)
 * isBigIntMinimum("15", 10n);
 */
export function isBigIntMinimum(value: unknown, minimum: bigint): value is bigint
{
  if (!isBigInt(value) || !isBigInt(minimum)) {
    return false;
  }

  return value >= minimum;
}

/**
 * Determines if the given value is a big integer and strictly greater than or equal to the specified minimum.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {bigint}  value   - The value to be checked if it satisfies the minimum constraint.
 * @param   {bigint}  minimum - The minimum value to compare against.
 *
 * @returns {boolean}         - Returns `true` if the value is a big integer and greater than or equal to the specified minimum;
 *                            otherwise, returns false.
 *
 * @throws  {TypeError}       - If the value or minimum is not a big integer.
 *
 * @example
 * // If imported as 'BigInt.Strict': BigInt.Strict.isMinimum(value, minimum);
 *
 * // true
 * strictIsBigIntMinimum(15n, 10n);
 *
 * // false
 * strictIsBigIntMinimum(5n, 10n);
 *
 * // Throws TypeError: [BigInt.Strict.isMinimum] "minimum" must be a big integer.
 * strictIsBigIntMinimum(15n, "10" as any);
 *
 * // Throws TypeError: [BigInt.Strict.isMinimum] "value" must be a big integer.
 * strictIsBigIntMinimum(undefined as any, 10n);
 */
export function strictIsBigIntMinimum(value: bigint, minimum: bigint): boolean
{
  assertBigInt(value, "value", "isMinimum");
  assertBigInt(minimum, "minimum", "isMinimum");

  return value >= minimum;
}