// Interfaces and types.
type Guard<T> = (value: any) => value is T;
type Assertion<T> = (value: any, parameter: string, caller: string) => asserts value is T;
type Expectation<T> = (value: any, parameter: string, expected: any | any[], caller: string) => asserts value is T;

// Import: Third-party functions.
import { isArray, isBigInt, isBoolean, isString } from "@type-check/guards";

// Import: Self-created functions.
import { isBigIntNonZero } from "./functions/isNonZero.js";
import { isBigIntPositive } from "./functions/isPositive.js";
import { bigIntUnequals } from "./functions/unequals.js";
import { isBigIntGreater } from "./functions/isGreater.js";

/**
 * Creates an assertion function that verifies if a given value satisfies the provided guard.
 * If the value does not satisfy the guard, a TypeError will be thrown with a descriptive message.
 *
 * @param   {Guard}   guard       - A function that returns true if the value satisfies the condition, false otherwise.
 * @param   {string}  description - A textual description of the expected type or condition for error reporting.
 *
 * @returns {Assertion}           - A function that asserts the value complies with the specified guard. Throws an error if the assertion fails.
 */
function _assert<T>(guard: Guard<T>, description: string): Assertion<T>
{
  return (value: any, identifier: string, caller: string): asserts value is T =>
  {
    if (!guard(value)) {
      throw new TypeError(`[BigInt.Strict.${caller}] "${identifier}" must be ${description}, got "${typeof value}".`, {
        cause: {
          function: `Strict.${caller}`,
          expected: description,
          given: value,
          parameter: identifier,
          type: typeof value
        }
      });
    }
  };
}

// Export: Assertions.
export const assertArray: Assertion<bigint[]> = _assert(isArray, "an array");
export const assertBigInt: Assertion<bigint> = _assert(isBigInt, "a big integer");
export const assertBoolean: Assertion<boolean> = _assert(isBoolean, "a boolean");
export const assertNonZero: Assertion<bigint> = _assert(isBigIntNonZero, "a non-zero big integer");
export const assertPositive: Assertion<bigint> = _assert(isBigIntPositive, "a positive big integer");
export const assertString: Assertion<string> = _assert(isString, "a string");

/**
 * A utility method to create custom type assertions with specified guard conditions and parameter constraints.
 *
 * @param   {Function} guard    - A function that acts as a type guard, determining if the given value satisfies the required conditions.
 * @param   {string} parameter  - A string describing the condition or constraint enforced by the guard.
 *
 * @returns {Expectation}       - A function that asserts the given value meets the specified conditions, throwing a `RangeError` otherwise.
 */
function _expect<T>(guard: Function, parameter: string): Expectation<T>
{
  return (value: any, identifier: string, expected: any | any[], caller: string): asserts value is T =>
  {
    // For isBetween we need two values to represent the range (given as an array).
    const args: any[] = Array.isArray(expected) ? expected : [expected];

    if (!guard(value, ...args))
    {
      // Format the display (e.g. "0 and 100" or just "10")
      const expectedDisplay = Array.isArray(expected) ? expected.join(" and ") : expected;

      throw new RangeError(`[BigInt.Strict.${caller}] The parameter "${identifier}" must be ${parameter} ${expectedDisplay}.`, {
        cause: {
          function: `Strict.${caller}`,
          given: value,
          expected: expectedDisplay,
          parameter: identifier,
          type: typeof value
        }
      });
    }
  };
}

// Export: Expectations
/** expectGreaterThan(value, "minimum and maximum", [minimum, maximum], "caller name"); */
export const expectGreaterThan: Expectation<bigint> = _expect(isBigIntGreater, "greater than");
/** expectNotToBe(base, "base", 1, "isPowerOf"); */
export const expectNotToBe: Expectation<bigint> = _expect(bigIntUnequals, "different from");