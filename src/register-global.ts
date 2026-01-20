// Import: Self-created functions.
import * as Methods from "./index.js";
import { lenient, strict } from "./defineMethods.js";

declare global
{
  /**
   * Extends the native BigIntConstructor interface to include
   * our custom augmentations.
   *
   * @author  Roland Milto (https://roland.milto.de/)
   * @version 2026-01-20
   */
  interface BigIntConstructor
  {
    // Static methods (Lenient)
    clamp: typeof Methods.bigIntClamp;
    equals: typeof Methods.bigIntEquals;
    hasBigInt: typeof Methods.hasBigInt;
    isBetween: typeof Methods.isBigIntBetween;
    isBigInt: typeof Methods.isBigInt;
    isBinary: typeof Methods.isBigIntBinary;
    isEven: typeof Methods.isBigIntEven;
    isGreater: typeof Methods.isBigIntGreater;
    isGreaterOrEqual: typeof Methods.isBigIntGreaterOrEqual;
    isHexadecimal: typeof Methods.isBigIntHexadecimal;
    isIn: typeof Methods.isBigIntIn;
    isLess: typeof Methods.isBigIntLess;
    isLessOrEqual: typeof Methods.isBigIntLessOrEqual;
    isMaximum: typeof Methods.isBigIntMaximum;
    isMinimum: typeof Methods.isBigIntMinimum;
    isMultipleOf: typeof Methods.isBigIntMultipleOf;
    isNegative: typeof Methods.isBigIntNegative;
    isNonNegative: typeof Methods.isBigIntNonNegative;
    isNonPositive: typeof Methods.isBigIntNonPositive;
    isNonZero: typeof Methods.isBigIntNonZero;
    isOctal: typeof Methods.isBigIntOctal;
    isOdd: typeof Methods.isBigIntOdd;
    isPositive: typeof Methods.isBigIntPositive;
    isPowerOf: typeof Methods.isBigIntPowerOf;
    isPrime: typeof Methods.isBigIntPrime;
    lerp: typeof Methods.bigIntLerp;
    modulo: typeof Methods.bigIntModulo;
    unequals: typeof Methods.bigIntUnequals;
    wrap: typeof Methods.bigIntWrap;

    /**
     * Strict Namespace.
     * All methods in this namespace throw errors on invalid input.
     */
    Strict:
      {
        clamp: typeof Methods.strictBigIntClamp;
        equals: typeof Methods.strictBigIntEquals;
        hasBigInt: typeof Methods.strictHasBigInt;
        isBetween: typeof Methods.strictIsBigIntBetween;
        isBigInt: typeof Methods.strictIsBigInt;
        isBinary: typeof Methods.strictIsBigIntBinary;
        isEven: typeof Methods.strictIsBigIntEven;
        isGreater: typeof Methods.strictIsBigIntGreater;
        isGreaterOrEqual: typeof Methods.strictIsBigIntGreaterOrEqual;
        isHexadecimal: typeof Methods.strictIsBigIntHexadecimal;
        isIn: typeof Methods.strictIsBigIntIn;
        isLess: typeof Methods.strictIsBigIntLess;
        isLessOrEqual: typeof Methods.strictIsBigIntLessOrEqual;
        isMaximum: typeof Methods.strictIsBigIntMaximum;
        isMinimum: typeof Methods.strictIsBigIntMinimum;
        isMultipleOf: typeof Methods.strictIsBigIntMultipleOf;
        isNegative: typeof Methods.strictIsBigIntNegative;
        isNonNegative: typeof Methods.strictIsBigIntNonNegative;
        isNonPositive: typeof Methods.strictIsBigIntNonPositive;
        isNonZero: typeof Methods.strictIsBigIntNonZero;
        isOctal: typeof Methods.strictIsBigIntOctal;
        isOdd: typeof Methods.strictIsBigIntOdd;
        isPositive: typeof Methods.strictIsBigIntPositive;
        isPowerOf: typeof Methods.strictIsBigIntPowerOf;
        isPrime: typeof Methods.strictIsBigIntPrime;
        lerp: typeof Methods.strictBigIntLerp;
        modulo: typeof Methods.strictBigIntModulo;
        unequals: typeof Methods.strictBigIntUnequals;
        wrap: typeof Methods.strictBigIntWrap;
      };
  }
}

/**
 * Registers all extensions to the global BigInt object.
 * Maps 'strictMethod' to 'BigInt.Strict.method' and 'method' to 'BigInt.method'.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 */
export function registerBigIntExtensions(): void
{
  const allEntries: [string, Function][] = Object.entries(Methods);

  for (let [name, fn] of allEntries)
  {
    // Skip `hasBigInt` and `isBigInt`.
    if (!name.endsWith("sBigInt")) {
      name = name.replace("BigInt", "");
    }

    // Prepare lenient `bigIntCeil` to `ceil` etc.
    if (name.startsWith("bigInt")) {
      name = name.charAt(6).toLowerCase() + name.slice(7);
    }

    if (name.startsWith("strict"))
    {
      // Transformation: strictCeil -> ceil
      const baseName: string = name.charAt(6).toLowerCase() + name.slice(7);
      strict(baseName as any, fn as any);
    }
    else {
      // Normal: ceil -> ceil
      lenient(name as any, fn as any);
    }
  }
}

// Automatically register when this file is imported
registerBigIntExtensions();