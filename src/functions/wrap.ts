// Import: Third-party functions.
import { isBigInt } from "@type-check/guards";

// Import: Self-created functions.
import { assertBigInt, expectGreaterThan } from "../assertions.js";

/**
 * Wraps a big integer around a bounded range defined by a minimum and maximum value.
 *
 * The wrapping ensures that the value is contained within the specified range
 * [minimum, maximum) by wrapping around when the value exceeds the bounds.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {bigint} value    - The big integer to be wrapped.
 * @param   {bigint} minimum  - The lower bound of the range.
 * @param   {bigint} maximum  - The upper bound of the range (exclusive).
 *
 * @returns {bigint}          - The wrapped value, contained within the specified range.
 */
function _wrap(value: bigint, minimum: bigint, maximum: bigint): bigint
{
  // Sort the values if necessary.
  if (minimum > maximum) {
    const tmp: bigint = minimum;
    minimum = maximum;
    maximum = tmp;
  }

  // Calculate the range.
  const range: bigint = maximum - minimum;
  if (range === 0n) {
    return minimum;
  }

  // Calculate the wrapped value.
  let v: bigint = (value - minimum) % range;
  if (v < 0n) {
    v += range;
  }

  return v + minimum;
}

/**
 * Wraps a big integer value within a specified cyclic range [min, max).
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {unknown} value   - The big integer to be wrapped.
 * @param   {bigint}  minimum - The inclusive lower bound of the range.
 * @param   {bigint}  maximum - The exclusive upper bound of the range.
 *
 * @returns {bigint | null}   - The wrapped big integer within the specified range, or `null` if arguments are invalid.
 *
 * @example
 * // If imported as 'BigInt': BigInt.wrap(value, minimum, maximum);
 *
 * // 10n (value is within range)
 * bigIntWrap(10n, 0n, 100n);
 *
 * // 10n (wraps around: 110n % 100n)
 * bigIntWrap(110n, 0n, 100n);
 *
 * // 90n (wraps backwards: -10n becomes 90n in a 100n-range)
 * bigIntWrap(-10n, 0n, 100n);
 *
 * // 5n (automatically swaps min/max if minimum > maximum)
 * bigIntWrap(15n, 10n, 0n);
 *
 * // null (lenient behavior for invalid types)
 * bigIntWrap("110", 0n, 100n);
 */
export function bigIntWrap(value: unknown, minimum: bigint, maximum: bigint): bigint | null
{
  // Check parameters first.
  if (!isBigInt(value) || !isBigInt(minimum) || !isBigInt(maximum)) {
    return null;
  }

  return _wrap(value, minimum, maximum);
}

/**
 * Wraps a big integer value within a specified cyclic range [min, max).
 * Throws an error if any of the parameters are not big integers or if the range is invalid.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {bigint}  value   - The big integer to be wrapped.
 * @param   {bigint}  minimum - The inclusive lower bound of the range.
 * @param   {bigint}  maximum - The exclusive upper bound of the range.
 *
 * @returns {bigint}          - The wrapped big integer within the specified range.
 *
 * @throws  {RangeError}      - If the maximum is not greater than the minimum.
 * @throws  {TypeError}       - If any of the parameters are not big integers.
 *
 * @example
 * // If imported as 'BigInt.Strict': BigInt.Strict.wrap(value, minimum, maximum);
 *
 * // 5n (within range [0n, 10n))
 * strictBigIntWrap(5n, 0n, 10n);
 *
 * // 0n (maximum is exclusive, so it wraps back to the minimum)
 * strictBigIntWrap(10n, 0n, 10n);
 *
 * // Throws RangeError: [BigInt.Strict.wrap] "maximum" must be greater than "minimum".
 * strictBigIntWrap(5n, 10n, 0n);
 *
 * // Throws TypeError: [BigInt.Strict.wrap] "value" must be a bigint.
 * strictBigIntWrap(null as any, 0n, 10n);
 */
export function strictBigIntWrap(value: bigint, minimum: bigint, maximum: bigint): bigint
{
  // Check parameters first.
  assertBigInt(value, "value", "wrap");
  assertBigInt(minimum, "minimum", "wrap");
  assertBigInt(maximum, "maximum", "wrap");
  expectGreaterThan(value, "minimum and maximum", [minimum, maximum], "wrap");

  return _wrap(value, minimum, maximum);
}