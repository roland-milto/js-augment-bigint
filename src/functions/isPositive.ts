// Import: Third-party functions.
import { isBigInt } from "@type-check/guards";

// Import: Self-created functions.
import { assertBigInt } from "../assertions.js";

/**
 * Checks if the given value is a big integer and is greater than zero.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {unknown} value   - The value to check.
 *
 * @returns {value is bigint} - Returns `true` if the value is a big integer and is greater than zero, otherwise `false`.
 *
 * @example
 * // If imported as 'BigInt': BigInt.isPositive(value);
 *
 * // true
 * isBigIntPositive(42n);
 *
 * // false (zero is not positive)
 * isBigIntPositive(0n);
 *
 * // false
 * isBigIntPositive(-5n);
 *
 * // false (lenient behavior for non-bigint types)
 * isBigIntPositive("42");
 */
export function isBigIntPositive(value: unknown): value is bigint
{
  if (!isBigInt(value)) {
    return false;
  }

  return value > 0n;
}

/**
 * Determines if the given value is a big integer and strictly greater than zero.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {bigint}  value - The value to be checked if it satisfies the positive constraint.
 *
 * @returns {boolean}       - Returns `true` if the value is a big integer and greater than zero; otherwise, returns `false`.
 *
 * @throws  {TypeError}     - If the given value is not a big integer.
 *
 * @example
 * // If imported as 'BigInt.Strict': BigInt.Strict.isPositive(value);
 *
 * // true
 * strictIsBigIntPositive(1n);
 *
 * // false
 * strictIsBigIntPositive(0n);
 *
 * // Throws TypeError: [BigInt.Strict.isPositive] "value" must be a big integer.
 * strictIsBigIntPositive("42");
 */
export function strictIsBigIntPositive(value: bigint): boolean
{
  assertBigInt(value, "value", "isPositive");

  return value > 0n;
}