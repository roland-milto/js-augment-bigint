// Import: Third-party functions.
import { isBigInt } from "@type-check/guards";

// Import: Self-created functions.
import { assertNonZero, assertBigInt } from "../assertions.js";
import { isBigIntNonZero } from "./isNonZero.js"

/**
 * Calculates the remainder of a division operation for big integers.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {bigint}  value   - The dividend.
 * @param   {bigint}  divisor - The divisor.
 *
 * @returns {bigint | null}   - Returns the remainder, or `null` if the arguments are invalid or the divisor is zero.
 *
 * @example
 * // If imported as 'BigInt': BigInt.modulo(value, divisor);
 *
 * // 1n
 * bigIntModulo(10n, 3n);
 *
 * // 0n
 * bigIntModulo(10n, 2n);
 *
 * // null (division by zero)
 * bigIntModulo(7n, 0n);
 *
 * // null (lenient behavior for non-bigint types)
 * bigIntModulo("10" as any, 3n);
 */
export function bigIntModulo(value: bigint, divisor: bigint): bigint | null
{
  if (!isBigInt(value) || !isBigIntNonZero(divisor)) {
    return null;
  }

  return value % divisor;
}

/**
 * Strictly calculates the remainder of a division operation for big integers.
 * Throws an error if any parameter is not a big integer or if the divisor is zero.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {bigint}  value   - The dividend.
 * @param   {bigint}  divisor - The divisor.
 *
 * @returns {bigint}          - Returns the remainder of the division.
 *
 * @throws  {TypeError}       - If any of the arguments are not big integers.
 * @throws  {RangeError}      - If the divisor is zero.
 *
 * @example
 * // If imported as 'BigInt.Strict': BigInt.Strict.modulo(value, divisor);
 *
 * // 1n
 * strictBigIntModulo(10n, 3n);
 *
 * // 0n
 * strictBigIntModulo(10n, 2n);
 *
 * // Throws RangeError: [BigInt.Strict.modulo] "divisor" must not be zero.
 * strictBigIntModulo(7n, 0n);
 *
 * // Throws TypeError: [BigInt.Strict.modulo] "value" must be a bigint.
 * strictBigIntModulo("10", 3n);
 */
export function strictBigIntModulo(value: bigint, divisor: bigint): bigint
{
  assertBigInt(value, "value", "modulo");
  assertNonZero(divisor, "divisor", "modulo");

  return value % divisor;
}