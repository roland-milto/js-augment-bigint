// Import: Third-party functions.
import { isHexadecimal } from "@type-check/guards";

// Import: Self-created functions.
import { assertString } from "../assertions.js";

/**
 * Determines whether the given value is a strict hexadecimal string.
 * A strict hexadecimal string is defined as a string containing only
 * valid hexadecimal characters (0-9, a-f, A-F).
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-21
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

  return isHexadecimal(value);
}