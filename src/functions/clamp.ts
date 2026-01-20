// Import: Third-party functions.
import { isBigInt } from "@type-check/guards";

// Import: Self-created functions.
import { assertBigInt, expectGreaterThan } from "../assertions.js";

/**
 * Restricts a given bigint to be within a specified range.
 * Sorts the values automatically if min > max.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {bigint} value    - The bigint to be clamped.
 * @param   {bigint} minimum  - The lower boundary of the range.
 * @param   {bigint} maximum  - The upper boundary of the range.
 *
 * @returns {bigint}          - The clamped value, which will be within the range defined by min and max.
 */
function _clamp(value: bigint, minimum: bigint, maximum: bigint): bigint
{
  let actualMin: bigint = minimum;
  let actualMax: bigint = maximum;

  if (actualMin > actualMax)
  {
    actualMin = maximum;
    actualMax = minimum;
  }

  return value < actualMin ? actualMin : value > actualMax ? actualMax : value;
}

/**
 * Restricts a bigint to be within the specified minimum and maximum values.
 *
 * If the value is less than the minimum, the minimum will be returned.
 * If the value is greater than the maximum, the maximum will be returned.
 * Otherwise, the original value is returned.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {unknown} value   - The bigint to be clamped.
 * @param   {bigint}  minimum - The lower bound of the range.
 * @param   {bigint}  maximum - The upper bound of the range.
 *
 * @returns {bigint | null}   - The clamped value within the range [min, max], or `null` if any input is not a bigint.
 *
 * @example
 * // If imported as 'BigInt': BigInt.clamp(value, minimum, maximum);
 *
 * // 50n (value is within range)
 * bigIntClamp(50n, 0n, 100n);
 *
 * // 0n (value is below the minimum)
 * bigIntClamp(-10n, 0n, 100n);
 *
 * // 100n (value is above maximum)
 * bigIntClamp(150n, 0n, 100n);
 *
 * // 50n (automatically swaps min/max if minimum > maximum)
 * bigIntClamp(50n, 100n, 0n);
 *
 * // null (lenient behavior for invalid types)
 * bigIntClamp("50", 0n, 100n);
 */
export function bigIntClamp(value: unknown, minimum: bigint, maximum: bigint): bigint | null
{
  if (!isBigInt(value) || !isBigInt(minimum) || !isBigInt(maximum)) {
    return null;
  }
  return _clamp(value, minimum, maximum);
}

/**
 * Restricts a bigint to be within the specified minimum and maximum bounds.
 * If the value is outside the range, it will be clamped to the nearest bound.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {bigint}  value   - The bigint to be clamped.
 * @param   {bigint}  minimum - The lower bound of the range.
 * @param   {bigint}  maximum - The upper bound of the range.
 *
 * @returns {bigint}          - The clamped value within the range defined by the minimum and maximum.
 *
 * @throws  {RangeError}      - If the maximum is not greater than the minimum.
 * @throws  {TypeError}       - If any of the parameters are not big integers.
 *
 * @example
 * // If imported as 'BigInt.Strict': BigInt.Strict.clamp(value, minimum, maximum);
 *
 * // 50n
 * strictBigIntClamp(50n, 0n, 100n);
 *
 * // 10n (clamped to the minimum)
 * strictBigIntClamp(5n, 10n, 20n);
 *
 * // Throws RangeError: [BigInt.Strict.clamp] "maximum" must be greater than "minimum".
 * strictBigIntClamp(50n, 100n, 0n);
 *
 * // Throws TypeError: [BigInt.Strict.clamp] "value" must be a bigint.
 * strictBigIntClamp(50, 0n, 100n);
 */
export function strictBigIntClamp(value: bigint, minimum: bigint, maximum: bigint): bigint
{
  assertBigInt(value, "value", "clamp");
  assertBigInt(minimum, "minimum", "clamp");
  assertBigInt(maximum, "maximum", "clamp");
  expectGreaterThan(value, "minimum and maximum", [minimum, maximum], "clamp");

  return _clamp(value, minimum, maximum);
}