// Import: Self-created functions.
import { assertBigInt } from "../assertions.js";

/**
 * Checks if two big integers are equal.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {unknown}  value  - The first value to compare.
 * @param   {unknown}  other  - The second value to compare.
 *
 * @returns {value is bigint} - Returns `true` if both values are big integers and equal, otherwise `false`.
 *
 * @example
 * // If imported as 'BigInt': BigInt.equals(value, other);
 *
 * // true
 * bigIntEquals(42n, 42n);
 *
 * // false
 * bigIntEquals(42n, 43n);
 *
 * // false (different types: bigint vs. number)
 * bigIntEquals(42n, 42);
 *
 * // false (lenient behavior for non-bigint types)
 * bigIntEquals("42", "42");
 */
export function bigIntEquals(value: unknown, other: unknown): value is bigint {
  return value === other;
}

/**
 * Determines if two big integers are strictly equal.
 * Throws an error if any of the parameters are not big integers.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {bigint} value   - The first bigint to compare.
 * @param   {bigint} other   - The second bigint to compare.
 *
 * @returns {boolean}        - Returns `true` if the values are equal; otherwise, `false`.
 *
 * @throws  {TypeError}      - If any of the parameters are not big integers.
 *
 * @example
 * // If imported as 'BigInt.Strict': BigInt.Strict.equals(value, other);
 *
 * // true
 * strictBigIntEquals(100n, 100n);
 *
 * // false
 * strictBigIntEquals(100n, 200n);
 *
 * // Throws TypeError: [BigInt.Strict.equals] "other" must be a bigint.
 * strictBigIntEquals(100n, 100 as any);
 */
export function strictBigIntEquals(value: bigint, other: bigint): boolean
{
  assertBigInt(value, "value", "equals");
  assertBigInt(other, "other", "equals");

  return value === other;
}