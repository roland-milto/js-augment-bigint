// Import: Third-party functions.
import { isBigInt, isArray } from "@type-check/guards";

// Import: Self-created functions.
import { assertArray, assertBigInt } from "../assertions.js";

/**
 * Checks if a value is a big integer and is present in the provided array.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {unknown}  value - The value to check.
 * @param   {bigint[]} list  - The array of big integers to compare against.
 *
 * @returns {value is bigint} Returns `true` if the value is in the list, otherwise `false`.
 *
 * @example
 * // If imported as 'BigInt': BigInt.isIn(value, list);
 *
 * // true
 * isBigIntIn(10n, [10n, 20n, 30n]);
 *
 * // false
 * isBigIntIn(15n, [10n, 20n, 30n]);
 *
 * // false (lenient behavior for invalid types)
 * isBigIntIn("10", [10n, 20n, 30n]);
 *
 * // false (invalid list type)
 * isBigIntIn(10n, null as any);
 */
export function isBigIntIn(value: unknown, list: bigint[]): value is bigint
{
  if (!isBigInt(value) || !isArray(list)) {
    return false;
  }

  return list.includes(value);
}

/**
 * Strictly determines if a big integer is present in the provided array.
 * Throws an error if the value is not a big integer or the list is not an array.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {bigint}    value - The big integer to search for.
 * @param   {bigint[]}  list  - The array of big integers to compare against.
 *
 * @returns {boolean}         - Returns `true` if the value is in the list; otherwise, `false`.
 *
 * @throws  {TypeError}       - If the value is not a big integer or the list is not an array.
 *
 * @example
 * // If imported as 'BigInt.Strict': BigInt.Strict.isIn(value, list);
 *
 * // true
 * strictIsBigIntIn(1n, [1n, 2n, 3n]);
 *
 * // false
 * strictIsBigIntIn(5n, [1n, 2n, 3n]);
 *
 * // Throws TypeError: [BigInt.Strict.isIn] The parameter "list" must be an array...
 * strictIsBigIntIn(10n, "10, 20" as any);
 *
 * // Throws TypeError: [BigInt.Strict.isIn] "value" must be a bigint.
 * strictIsBigIntIn(undefined as any, [1n, 2n, 3n]);
 */
export function strictIsBigIntIn(value: bigint, list: bigint[]): boolean
{
  assertBigInt(value, "value", "isIn");
  assertArray(list, "list", "isIn");

  return list.includes(value);
}