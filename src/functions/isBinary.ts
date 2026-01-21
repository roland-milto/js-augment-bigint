// Import: Third-party functions.
import { isBinary } from "@type-check/guards";

// Import: Self-created functions.
import { assertString } from "../assertions.js";

/**
 * Strictly determines if the given value is a binary string.
 * Throws a TypeError if the value is not a string.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-21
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
  assertString(value, "value", "isBinary");

  return isBinary(value);
}