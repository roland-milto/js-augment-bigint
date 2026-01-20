// Import: Third-party functions.
import { isBigInt } from "@type-check/guards";

// Import: Self-created functions.
import { assertBigInt } from "../assertions.js";

/**
 * Checks if the given value is a big integer and is less than or equal to zero.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {unknown} value   - The value to check.
 *
 * @returns {value is bigint} - Returns `true` if the value is a big integer and is less than or equal to zero,
 *                            otherwise `false`.
 *
 * @example
 * // If imported as 'BigInt': BigInt.isNonPositive(value);
 *
 * // true
 * isBigIntNonPositive(-42n);
 *
 * // true (zero is non-positive)
 * isBigIntNonPositive(0n);
 *
 * // false
 * isBigIntNonPositive(1n);
 *
 * // false (lenient behavior for non-bigint types)
 * isBigIntNonPositive("-42");
 */
export function isBigIntNonPositive(value: unknown): value is bigint
{
  if (!isBigInt(value)) {
    return false;
  }

  return value <= 0n;
}

/**
 * Determines if the given value is a big integer and strictly less than or equal to zero.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {bigint}  value   - The value to be checked if it satisfies the non-positive constraint.
 *
 * @returns {boolean}         - Returns `true` if the value is a big integer and less than or equal to zero;
 *                            otherwise, returns `false`.
 *
 * @throws  {TypeError}       - If the value is not a big integer.
 *
 * @example
 * // If imported as 'BigInt.Strict': BigInt.Strict.isNonPositive(value);
 *
 * // true
 * strictIsBigIntNonPositive(0n);
 *
 * // false
 * strictIsBigIntNonPositive(10n);
 *
 * // Throws TypeError: [BigInt.Strict.isNonPositive] "value" must be a big integer.
 * strictIsBigIntNonPositive("0" as any);
 */
export function strictIsBigIntNonPositive(value: bigint): boolean
{
  assertBigInt(value, "value", "isNonPositive");

  return value <= 0n;
}