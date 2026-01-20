// Import: Self-created functions.
import { assertPositive, expectNotToBe } from "../assertions.js";
import { isBigIntPositive } from "./isPositive.js";

/**
 * Core logic to check if a value is a power of a specified base using big integers.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {bigint}  value - The value to check.
 * @param   {bigint}  base  - The base to check against.
 *
 * @returns {boolean}       - Returns `true` if the value is a power of the base, otherwise `false`.
 */
function _isPowerOf(value: bigint, base: bigint): boolean
{
  // Any positive big integer to the power of 0 is 1.
  if (value === 1n) {
    return true;
  }

  // Optimized path for base 2 (Power of two).
  if (base === 2n) {
    return (value & (value - 1n)) === 0n;
  }

  // Iterative approach for big integers to maintain absolute precision.
  let current: bigint = base;
  while (current < value) {
    current *= base;
  }

  return current === value;
}

/**
 * Checks if the given value is a big integer and a power of the specified base.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {unknown} value   - The value to evaluate.
 * @param   {bigint}  base    - The base to compare against.
 *
 * @returns {value is bigint} - Returns `true` if the value is a power of the base, otherwise `false`.
 *
 * @example
 * // If imported as 'BigInt': BigInt.isPowerOf(value, base);
 *
 * // true (2n^3 = 8n)
 * isBigIntPowerOf(8n, 2n);
 *
 * // true (any positive base to the power of 0 is 1n)
 * isBigIntPowerOf(1n, 10n);
 *
 * // false (10n is not a power of 2n)
 * isBigIntPowerOf(10n, 2n);
 *
 * // false (base 1n is mathematically invalid for powers)
 * isBigIntPowerOf(8n, 1n);
 */
export function isBigIntPowerOf(value: unknown, base: bigint): value is bigint
{
  // Logarithms only work for positive big integers and base cannot be 1.
  if (!isBigIntPositive(value) || !isBigIntPositive(base) || base === 1n) {
    return false;
  }

  return _isPowerOf(value, base);
}

/**
 * Strictly determines if a big integer is a power of the specified base.
 * Throws an error if any parameter is not a positive big integer or if the base is 1.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {bigint}  value - The value to check.
 * @param   {bigint}  base  - The base value.
 *
 * @returns {boolean}       - Returns `true` if the value is a power of the base; otherwise, `false`.
 *
 * @throws  {TypeError}     - If any parameter is not a positive big integer.
 * @throws  {RangeError}    - If the base is 1.
 *
 * @example
 * // If imported as 'BigInt.Strict': BigInt.Strict.isPowerOf(value, base);
 *
 * // true
 * strictIsBigIntPowerOf(16n, 2n);
 *
 * // false
 * strictIsBigIntPowerOf(15n, 2n);
 *
 * // Throws RangeError: [BigInt.Strict.isPowerOf] "base" must not be 1.
 * strictIsBigIntPowerOf(8n, 1n);
 *
 * // Throws TypeError: [BigInt.Strict.isPowerOf] "value" must be a positive bigint.
 * strictIsBigIntPowerOf(-8n, 2n);
 */
export function strictIsBigIntPowerOf(value: bigint, base: bigint): boolean
{
  assertPositive(value, "value", "isPowerOf");
  assertPositive(base, "base", "isPowerOf");
  expectNotToBe(base, "base", 1, "isPowerOf");

  return _isPowerOf(value, base);
}