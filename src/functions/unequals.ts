// Import: Self-created functions.
import { bigIntEquals, strictBigIntEquals } from "./equals.js";

/**
 * Checks if two big integers are not equal.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {unknown} value - The first big integer to compare.
 * @param   {unknown} other - The second big integer to compare.
 *
 * @returns {boolean}       - Returns `true` if the values are not equal, otherwise `false`.
 *
 * @example
 * // If imported as 'BigInt': BigInt.unequals(value, other);
 *
 * // true
 * bigIntUnequals(42n, 43n);
 *
 * // false
 * bigIntUnequals(10n, 10n);
 *
 * // true (different types are considered unequal)
 * bigIntUnequals(42n, 42);
 *
 * // true (lenient behavior for different types)
 * bigIntUnequals(42n, "42");
 */
export function bigIntUnequals(value: unknown, other: unknown): boolean {
  return !bigIntEquals(value, other);
}

/**
 * Strictly determines if two big integers are not equal.
 * Throws an error if any of the parameters are not big integers.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {bigint}  value - The first big integer to compare.
 * @param   {bigint}  other - The second big integer to compare.
 *
 * @returns {boolean}       - Returns `true` if the values are not equal, otherwise `false`.
 *
 * @throws  {TypeError}     - If either `value` or `other` is not a big integer.
 *
 * @example
 * // If imported as 'BigInt.Strict': BigInt.Strict.unequals(value, other);
 *
 * // true
 * strictBigIntUnequals(10n, 20n);
 *
 * // false
 * strictBigIntUnequals(100n, 100n);
 *
 * // Throws TypeError: [BigInt.Strict.unequals] "other" must be a big integer.
 * strictBigIntUnequals(10n, "10" as any);
 */
export function strictBigIntUnequals(value: bigint, other: bigint): boolean {
  return !strictBigIntEquals(value, other);
}