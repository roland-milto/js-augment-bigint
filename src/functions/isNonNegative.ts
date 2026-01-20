// Import: Third-party functions.
import { isBigInt } from "@type-check/guards";

// Import: Self-created functions.
import { assertBigInt } from "../assertions.js";

/**
 * Checks if the given value is a big integer and is greater than or equal to zero.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {unknown} value   - The value to check.
 *
 * @returns {value is bigint} - Returns `true` if the value is a big integer and is greater than or equal to zero,
 *                            otherwise `false`.
 *
 * @example
 * // If imported as 'BigInt': BigInt.isNonNegative(value);
 *
 * // true
 * isBigIntNonNegative(42n);
 *
 * // true (zero is non-negative)
 * isBigIntNonNegative(0n);
 *
 * // false
 * isBigIntNonNegative(-1n);
 *
 * // false (lenient behavior for non-bigint types)
 * isBigIntNonNegative("42");
 */
export function isBigIntNonNegative(value: unknown): value is bigint
{
  if (!isBigInt(value)) {
    return false;
  }

  return value >= 0n;
}

/**
 * Determines if the given value is a big integer and strictly greater than or equal to zero.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {bigint}  value   - The value to be checked if it satisfies the non-negative constraint.
 *
 * @returns {boolean}         - Returns `true` if the value is a big integer and strictly greater than or equal to zero;
 *                            otherwise, returns `false`.
 *
 * @throws  {TypeError}       - If the value is not a big integer.
 *
 * @example
 * // If imported as 'BigInt.Strict': BigInt.Strict.isNonNegative(value);
 *
 * // true
 * strictIsBigIntNonNegative(0n);
 *
 * // false
 * strictIsBigIntNonNegative(-10n);
 *
 * // Throws TypeError: [BigInt.Strict.isNonNegative] "value" must be a big integer.
 * strictIsBigIntNonNegative("0" as any);
 */
export function strictIsBigIntNonNegative(value: bigint): boolean
{
  assertBigInt(value, "value", "isNonNegative");

  return value >= 0n;
}