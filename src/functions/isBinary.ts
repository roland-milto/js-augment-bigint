// Import: Third-party functions.
import { isString } from "@type-check/guards";

// Import: Self-created functions.
import { assertString } from "../assertions.js";

// Regular expression for binary literals (optional 0b/0B prefix followed by 0-1).
const BINARY_LITERAL_REGEX = /^(?:0[bB])?[01]+$/;

/**
 * Checks if the given string represents a valid binary literal.
 *
 * A valid binary literal is a string containing only binary digits (0 and 1)
 * and does not have leading or trailing whitespace.
 *
 * A prefix of `0b` or `0B` is optional.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-15
 *
 * @param   {string}  value - The string to check if it's a binary literal.
 *
 * @returns {boolean}       - Returns `true` if the string is a valid binary literal, otherwise `false`.
 */
function _isBigIntBinary(value: string): boolean
{
  // Reject leading/trailing whitespace without allocating via trim().
  const first: number = value.charCodeAt(0);
  const last: number = value.charCodeAt(value.length - 1);

  if (first <= 32 || last <= 32) {
    return false;
  }

  return BINARY_LITERAL_REGEX.test(value);
}

/**
 * Determines if the given value is a binary string.
 * A binary string is a string optionally prefixed with `0b` or `0B`, followed by binary digits.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-15
 *
 * @param   {unknown} value   - The value to be checked.
 *
 * @returns {value is string} - Returns `true` if the value is a binary string, otherwise `false`.
 *
 * @example
 * // If imported as 'BigInt': BigInt.isBinary(value);
 *
 * // true (with prefix)
 * isBigIntBinary("0b1010");
 *
 * // true (without prefix)
 * isBigIntBinary("1010");
 *
 * // false (invalid characters)
 * isBigIntBinary("0b1020");
 *
 * // false (lenient behavior for non-string types)
 * isBigIntBinary(0b1010);
 */
export function isBigIntBinary(value: unknown): value is string
{
  if (!isString(value) || value.length === 0) {
    return false;
  }

  return _isBigIntBinary(value);
}

/**
 * Strictly determines if the given value is a binary string.
 * Throws a TypeError if the value is not a string.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-15
 *
 * @param   {string}  value - The value to be checked.
 *
 * @returns {boolean}       - Returns `true` if the value is a binary string; otherwise, `false`.
 *
 * @throws  {TypeError}     - If the provided value is not a string.
 *
 * @example
 * // If imported as 'BigInt.Strict': BigInt.Strict.isBinary(value);
 *
 * // true
 * strictIsBigIntBinary("0B1100");
 *
 * // false (whitespace is rejected by internal logic)
 * strictIsBigIntBinary(" 1010 ");
 *
 * // false (empty strings are rejected)
 * strictIsBigIntBinary("");
 *
 * // Throws TypeError: [BigInt.Strict.isBinary] "value" must be a string.
 * strictIsBigIntBinary(1010);
 */
export function strictIsBigIntBinary(value: string): boolean
{
  assertString(value, "value", "isBigIntBinary");

  return _isBigIntBinary(value);
}