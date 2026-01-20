// Import: Third-party functions.
import { isString } from "@type-check/guards";

// Import: Self-created functions.
import { assertString } from "../assertions.js";

// Regular expression for octal literals.
const OCTAL_LITERAL_REGEX = /^[+-]?0[oO][0-7]+$/;

/**
 * Determines if the given string represents a valid octal big integer.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-15
 *
 * @param   {string}  value - The input string to be checked.
 *
 * @returns {boolean}       - Returns `true` if the string is a valid octal big integer, otherwise `false`.
 */
function _isOctal(value: string): boolean
{
  if (value.length > 512 || value.trim() !== value) {
    return false;
  }

  return OCTAL_LITERAL_REGEX.test(value);
}

/**
 * Determines if the given value is a valid octal string.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-15
 *
 * @param   {unknown} value   - The value to be checked.
 *
 * @returns {value is string} - Returns `true` if the value is an octal string, otherwise `false`.
 *
 * @example
 * // If imported as 'BigInt': BigInt.isOctal(value);
 *
 * // true
 * isBigIntOctal("0o123");
 *
 * // true (case-insensitive and signed)
 * isBigIntOctal("+0O755");
 *
 * // false (contains invalid digit '8')
 * isBigIntOctal("0o128");
 *
 * // false (lenient behavior for non-string types)
 * isBigIntOctal(0o123);
 */
export function isBigIntOctal(value: unknown): value is string
{
  if (!isString(value)) {
    return false;
  }

  return _isOctal(value);
}

/**
 * Checks if the provided value is a string representing a valid octal big integer in strict format.
 * A valid strict octal string should only contain digits from 0 to 7.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-15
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

  return _isOctal(value);
}