// Import: Third-party functions.
import { isString } from "@type-check/guards";

// Import: Self-created functions.
import { assertString } from "../assertions.js";

// Regular expression for hexadecimal literals.
const HEX_LITERAL_REGEX = /^[+-]?0[xX][0-9a-fA-F]+$/;

/**
 * Checks if a given string is a valid hexadecimal big integer value.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-15
 *
 * @param   {string}  value - The string to verify as a hexadecimal big integer.
 *
 * @returns {boolean}       - Returns `true` if the string is a valid hexadecimal big integer, otherwise `false`.
 */
function _isHexadecimal(value: string): boolean
{
  if (value.length > 512 || value.trim() !== value) {
    return false;
  }

  return HEX_LITERAL_REGEX.test(value);
}

/**
 * Checks if the given value is a hexadecimal string.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-15
 *
 * @param   {unknown} value   - The value to be checked.
 *
 * @returns {value is string} - Returns `true` if the value is a hexadecimal string, otherwise `false`.
 *
 * @example
 * // If imported as 'BigInt': BigInt.isHexadecimal(value);
 *
 * // true (with prefix)
 * isBigIntHexadecimal("0x1A2B");
 *
 * // true (case-insensitive and signed)
 * isBigIntHexadecimal("-0Xff");
 *
 * // false (prefix '0x' is mandatory, according to regex)
 * isBigIntHexadecimal("1A2B");
 *
 * // false (lenient behavior for non-string types)
 * isBigIntHexadecimal(0x1A2B);
 */
export function isBigIntHexadecimal(value: unknown): value is string
{
  if (!isString(value)) {
    return false;
  }

  return _isHexadecimal(value);
}

/**
 * Determines whether the given value is a strict hexadecimal string.
 * A strict hexadecimal string is defined as a string containing only
 * valid hexadecimal characters (0-9, a-f, A-F).
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-15
 *
 * @param   {string}  value - The value to be checked for strict hexadecimal format.
 *
 * @returns {boolean}       - Returns `true` if the value is a string and strictly adheres to hexadecimal format, otherwise `false`.
 *
 * @throws  {TypeError}     - If the provided value is not a string.
 *
 * @example
 * // If imported as 'BigInt.Strict': BigInt.Strict.isHexadecimal(value);
 *
 * // true
 * strictIsBigIntHexadecimal("0xABC123");
 *
 * // false (invalid characters for hex)
 * strictIsBigIntHexadecimal("0xG123");
 *
 * // false (whitespace is not allowed)
 * strictIsBigIntHexadecimal(" 0x1A ");
 *
 * // Throws TypeError: [BigInt.Strict.isHexadecimal] "value" must be a string.
 * strictIsBigIntHexadecimal(0xFF);
 */
export function strictIsBigIntHexadecimal(value: string): boolean
{
  assertString(value, "value", "isHexadecimal");

  return _isHexadecimal(value);
}