// Import: Third-party functions.
import { isBigInt } from "@type-check/guards";

// Import: Self-created functions.
import { assertBigInt } from "../assertions.js";

/**
 * Checks if the given value is a big integer and is less than zero.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {unknown} value   - The value to check.
 *
 * @returns {value is bigint} - Returns `true` if the value is a big integer and is less than zero,
 *                            otherwise `false`.
 *
 * @example
 * // If imported as 'BigInt': BigInt.isNegative(value);
 *
 * // true
 * isBigIntNegative(-42n);
 *
 * // false (zero is not negative)
 * isBigIntNegative(0n);
 *
 * // false
 * isBigIntNegative(42n);
 *
 * // false (lenient behavior for non-bigint types)
 * isBigIntNegative("-42");
 */
export function isBigIntNegative(value: unknown): value is bigint
{
  if (!isBigInt(value)) {
    return false;
  }

  return value < 0n;
}

/**
 * Determines if the given value is a big integer and strictly less than zero.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {bigint}  value   - The value to be checked if it satisfies the negative constraint.
 *
 * @returns {boolean}         - Returns `true` if the value is a big integer and less than zero;
 *                            otherwise, returns `false`.
 *
 * @throws  {TypeError}       - If the value is not a big integer.
 *
 * @example
 * // If imported as 'BigInt.Strict': BigInt.Strict.isNegative(value);
 *
 * // true
 * strictIsBigIntNegative(-10n);
 *
 * // false
 * strictIsBigIntNegative(0n);
 *
 * // Throws TypeError: [BigInt.Strict.isNegative] "value" must be a big integer.
 * strictIsBigIntNegative("-42" as any);
 */
export function strictIsBigIntNegative(value: bigint): boolean
{
  assertBigInt(value, "value", "isNegative");

  return value < 0n;
}