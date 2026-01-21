// Import: Third-party functions.
import { isOctal } from "@type-check/guards";

// Import: Self-created functions.
import { assertString } from "../assertions.js";

/**
 * Checks if the provided value is a string representing a valid octal big integer in strict format.
 * A valid strict octal string should only contain digits from 0 to 7.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-21
 *
 * @param   {string} value  - The value to be checked for strict octal format compliance.
 *
 * @returns {boolean}       - Returns `true` if the value is a string in strict octal format; otherwise `false`.
 *
 * @throws  {TypeError}     - If the provided value is not a string.
 *
 * @example
 * // If imported as 'BigInt.Strict': BigInt.Strict.isOctal(value);
 *
 * // true
 * strictIsBigIntOctal("0o777");
 *
 * // false (whitespace is not allowed by internal logic)
 * strictIsBigIntOctal(" 0o123 ");
 *
 * // Throws TypeError ("value" must be a string)
 * strictIsBigIntOctal(0o123);
 */
export function strictIsBigIntOctal(value: string): boolean
{
  assertString(value, "value", "isOctal");

  return isOctal(value);
}