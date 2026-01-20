// Import: Third-party functions.
import { isBigInt } from "@type-check/guards";

// Import: Self-created functions.
import { assertBigInt } from "../assertions.js";

/**
 * Performs linear interpolation between two big integers.
 * The amount is treated as a percentage (0n to 100n).
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {unknown} start  - The start big integer.
 * @param   {bigint}  end    - The end big integer.
 * @param   {bigint}  amount - The interpolation factor as a percentage (e.g., 50n for 50%).
 *
 * @returns {bigint | null}   - The interpolated big integer, or `null` if arguments are invalid.
 *
 * @example
 * // If imported as 'BigInt': BigInt.lerp(start, end, amount);
 *
 * // 50n (50% between 0 and 100)
 * bigIntLerp(0n, 100n, 50n);
 *
 * // 11n (10% between 10 and 20)
 * bigIntLerp(10n, 20n, 10n);
 *
 * // 150n (extrapolation: 150% of the range)
 * bigIntLerp(0n, 100n, 150n);
 *
 * // null (lenient behavior for invalid types)
 * bigIntLerp("0", 100n, 50n);
 */
export function bigIntLerp(start: unknown, end: bigint, amount: bigint): bigint | null
{
  if (!isBigInt(start) || !isBigInt(end) || !isBigInt(amount)) {
    return null;
  }

  return start + ((end - start) * amount) / 100n;
}

/**
 * Strictly performs linear interpolation between two big integers.
 * The amount is treated as a percentage (0n to 100n).
 * Throws an error if any parameter is not a big integer.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {bigint}  start  - The start big integer.
 * @param   {bigint}  end    - The end big integer.
 * @param   {bigint}  amount - The interpolation factor as a percentage (e.g., 50n for 50%).
 *
 * @returns {bigint}         - The interpolated big integer.
 *
 * @throws  {TypeError}      - If any parameter is not a big integer.
 *
 * @example
 * // If imported as 'BigInt.Strict': BigInt.Strict.lerp(start, end, amount);
 *
 * // 50n
 * strictBigIntLerp(0n, 100n, 50n);
 *
 * // 0n (start value)
 * strictBigIntLerp(0n, 100n, 0n);
 *
 * // 100n (end value)
 * strictBigIntLerp(0n, 100n, 100n);
 *
 * // Throws TypeError: [BigInt.Strict.lerp] "start" must be a bigint.
 * strictBigIntLerp(0, 100n, 50n);
 */
export function strictBigIntLerp(start: bigint, end: bigint, amount: bigint): bigint
{
  assertBigInt(start, "start", "lerp");
  assertBigInt(end, "end", "lerp");
  assertBigInt(amount, "amount", "lerp");

  return start + ((end - start) * amount) / 100n;
}