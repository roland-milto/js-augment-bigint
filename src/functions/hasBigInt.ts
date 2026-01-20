// Import: Third-party functions.
import { isBigInt, isString } from "@type-check/guards";

// Import: Self-created functions.
import { assertBigInt } from "../assertions.js";

/**
 * Determines if a bigint contains a specific digit or string as a substring.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-15
 *
 * @param   {bigint}          value - The bigint to be checked.
 * @param   {bigint | string} has   - The digit or string to search for within the bigint.
 *
 * @returns {boolean}               - Returns `true` if the digit or string is found within the bigint; otherwise, `false`.
 */
function _hasBigInt(value: bigint, has: bigint | string): boolean
{
  const searchString: string = isBigInt(has) ? has.toString() : has;

  return value.toString().includes(searchString);
}

/**
 * Checks if the string representation of a bigint contains a specific substring or digit.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-15
 *
 * @param   {unknown}         value - The bigint to check.
 * @param   {bigint | string} has   - The substring or digit to search for in the bigint.
 *
 * @returns {value is bigint}       - Returns `true` if the bigint contains the specified substring, otherwise `false`.
 *
 * @example
 * // If imported as 'BigInt': BigInt.hasBigInt(value, has);
 *
 * // true (contains digit 7)
 * bigIntHasBigInt(123478n, 7n);
 *
 * // true (contains the substring "45")
 * bigIntHasBigInt(123456n, "45");
 *
 * // false (lenient behavior for invalid types)
 * bigIntHasBigInt("123n", 1n);
 */
export function hasBigInt(value: unknown, has: bigint | string): value is bigint
{
  if (!isBigInt(value) || (!isBigInt(has) && !isString(has))) {
    return false;
  }

  return _hasBigInt(value, has);
}

/**
 * Strictly checks if the string representation of a big integer contains a specific substring or digit.
 * Throws an error if the value is not a finite big integer.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-15
 *
 * @param   {bigint}          value - The big integer to check.
 * @param   {bigint | string} has   - The substring or digit to search for in the big integer.
 *
 * @returns {boolean}               - Returns `true` if the big integer contains the specified substring, otherwise `false`.
 *
 * @throws  {TypeError}             - If the value is not a finite big integer, or the search value is not a bigint or string.
 *
 * @example
 * // If imported as 'BigInt.Strict': BigInt.Strict.hasBigInt(value, has);
 *
 * // true
 * strictBigIntHasBigInt(98765n, 87n);
 *
 * // false
 * strictBigIntHasBigInt(100n, "5");
 *
 * // Throws TypeError: [BigInt.Strict.hasBigInt] Expected search value...
 * strictBigIntHasBigInt(100n, null as any);
 *
 * // Throws TypeError: [BigInt.Strict.hasBigInt] "value" must be a bigint.
 * strictBigIntHasBigInt(100 as any, 1n);
 */
export function strictHasBigInt(value: bigint, has: bigint | string): boolean
{
  assertBigInt(value, "value", "hasBigInt");

  if (!isBigInt(has) && !isString(has)) {
    throw new TypeError(`[BigInt.Strict.hasBigInt] Expected search value to be a bigint or string, got "${typeof has}".`);
  }

  return _hasBigInt(value, has);
}