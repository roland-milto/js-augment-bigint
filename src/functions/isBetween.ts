// Import: Third-party functions.
import { isBigInt, isBoolean } from "@type-check/guards";

// Import: Self-created functions.
import { assertBigInt, assertBoolean, expectGreaterThan } from "../assertions.js";
import { checkBetween } from "../utils/checkBetween.js";

/**
 * Checks if a bigint is within a specified range, optionally inclusive or exclusive.
 * Automatically handles swapped start and end values.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {unknown} value             - The value to check.
 * @param   {bigint}  start             - The start of the range.
 * @param   {bigint}  end               - The end of the range.
 * @param   {boolean} [inclusive=true]  - Indicates whether the range should be inclusive (default is `true`).
 *
 * @returns {value is bigint}           - Returns `true` if the bigint is within the range, `false` otherwise.
 *
 * @example
 * // If imported as 'BigInt': BigInt.isBetween(value, start, end, inclusive);
 *
 * // true (inclusive by default)
 * isBigIntBetween(5n, 1n, 10n);
 *
 * // true (boundary check inclusive)
 * isBigIntBetween(10n, 1n, 10n);
 *
 * // true (automatically handles swapped boundaries)
 * isBigIntBetween(5n, 10n, 1n);
 *
 * // false (boundary check exclusive)
 * isBigIntBetween(10n, 1n, 10n, false);
 *
 * // false (lenient behavior for invalid types)
 * isBigIntBetween("5", 1n, 10n);
 */
export function isBigIntBetween(value: unknown, start: bigint, end: bigint, inclusive: boolean = true): value is bigint
{
  if (!isBigInt(value) || !isBigInt(start) || !isBigInt(end) || !isBoolean(inclusive)) {
    return false;
  }

  return checkBetween(value, start, end, inclusive);
}

/**
 * Determines if a bigint is strictly within a specified range.
 * Throws an error if any of the parameters are invalid or if the range is logically incorrect.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {bigint}  value             - The value to be checked.
 * @param   {bigint}  start             - The start of the range.
 * @param   {bigint}  end               - The end of the range.
 * @param   {boolean} [inclusive=true]  - Indicates whether the range should be inclusive.
 *
 * @returns {boolean}                   - Returns `true` if the value is within the range; otherwise, `false`.
 *
 * @throws  {RangeError}                - If the start value is greater than the end value.
 * @throws  {TypeError}                 - If any of the parameters are not big integers.
 *
 * @example
 * // If imported as 'BigInt.Strict': BigInt.Strict.isBetween(value, start, end, inclusive);
 *
 * // true
 * strictIsBigIntBetween(5n, 1n, 10n);
 *
 * // Throws RangeError: [BigInt.Strict.isBetween] "end" must be greater than "start".
 * strictIsBigIntBetween(5n, 10n, 1n);
 *
 * // Throws TypeError: [BigInt.Strict.isBetween] "inclusive" must be a boolean.
 * strictIsBigIntBetween(5n, 1n, 10n, "true");
 *
 * // Throws TypeError: [BigInt.Strict.isBetween] "value" must be a bigint.
 * strictIsBigIntBetween(5, 1n, 10n);
 */
export function strictIsBigIntBetween(value: bigint, start: bigint, end: bigint, inclusive: boolean = true): boolean
{
  assertBigInt(value, "value", "isBetween");
  assertBigInt(start, "start", "isBetween");
  assertBigInt(end, "end", "isBetween");
  assertBoolean(inclusive, "inclusive", "isBetween");
  expectGreaterThan(end, "end", start, "isBetween");

  return checkBetween(value, start, end, inclusive);
}