// Import: Third-party functions.
import { isBigInt } from "@type-check/guards";

// Import: Self-created functions.
import { assertBigInt } from "../assertions.js";

/**
 * Checks if the given value is a big integer and is not equal to zero.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {unknown} value   - The value to check.
 *
 * @returns {value is bigint} - Returns `true` if the value is a big integer and is not equal to zero,
 *                            otherwise `false`.
 *
 * @example
 * // If imported as 'BigInt': BigInt.isNonZero(value);
 *
 * // true
 * isBigIntNonZero(42n);
 *
 * // true (negative big integers are non-zero)
 * isBigIntNonZero(-1n);
 *
 * // false (zero is excluded)
 * isBigIntNonZero(0n);
 *
 * // false (lenient behavior for non-bigint types)
 * isBigIntNonZero("42");
 */
export function isBigIntNonZero(value: unknown): value is bigint
{
  if (!isBigInt(value)) {
    return false;
  }

  return value !== 0n;
}

/**
 * Determines if the given value is a big integer and strictly not equal to zero.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {bigint}          value - The value to be checked if it satisfies the non-zero constraint.
 *
 * @returns {boolean}               - Returns `true` if the value is a big integer and not equal to zero;
 *                                  otherwise, returns `false`.
 *
 * @throws  {TypeError}             - If the value is not a big integer.
 *
 * @example
 * // If imported as 'BigInt.Strict': BigInt.Strict.isNonZero(value);
 *
 * // true
 * strictIsBigIntNonZero(1n);
 *
 * // false
 * strictIsBigIntNonZero(0n);
 *
 * // Throws TypeError: [BigInt.Strict.isNonZero] "value" must be a big integer.
 * strictIsBigIntNonZero(null as any);
 *
 * // Throws TypeError: [BigInt.Strict.isNonZero] "value" must be a big integer.
 * strictIsBigIntNonZero("42" as any);
 */
export function strictIsBigIntNonZero(value: bigint): boolean
{
  assertBigInt(value, "value", "isNonZero");

  return value !== 0n;
}