/**
 * @package     @js-augment/bigint
 * @see         https://github.com/roland-milto/js-augment-bigint
 * @author      Roland Milto (https://roland.milto.de/)
 */

// Export: Self-created functions.
export { bigIntClamp, strictBigIntClamp } from "./functions/clamp.js";
export { bigIntEquals, strictBigIntEquals } from "./functions/equals.js";
export { hasBigInt, strictHasBigInt } from "./functions/hasBigInt.js";
export { isBigIntBetween, strictIsBigIntBetween } from "./functions/isBetween.js";
export { isBigInt, isBigInt as strictIsBigInt } from "@type-check/guards";
export { isBinary as isBigIntBinary } from "@type-check/guards";
export { strictIsBigIntBinary } from "./functions/isBinary.js";
export { isBigIntEven, strictIsBigIntEven } from "./functions/isEven.js";
export { isBigIntGreater, strictIsBigIntGreater } from "./functions/isGreater.js";
export { isBigIntGreaterOrEqual, strictIsBigIntGreaterOrEqual } from "./functions/isGreaterOrEqual.js";
export { isHexadecimal as isBigIntHexadecimal } from "@type-check/guards";
export { strictIsBigIntHexadecimal } from "./functions/isHexadecimal.js";
export { isBigIntIn, strictIsBigIntIn } from "./functions/isIn.js";
export { isBigIntLess, strictIsBigIntLess } from "./functions/isLess.js";
export { isBigIntLessOrEqual, strictIsBigIntLessOrEqual } from "./functions/isLessOrEqual.js";
export { isBigIntMaximum, strictIsBigIntMaximum } from "./functions/isMaximum.js";
export { isBigIntMinimum, strictIsBigIntMinimum } from "./functions/isMinimum.js";
export { isBigIntMultipleOf, strictIsBigIntMultipleOf } from "./functions/isMultipleOf.js";
export { isBigIntNegative, strictIsBigIntNegative } from "./functions/isNegative.js";
export { isBigIntNonNegative, strictIsBigIntNonNegative } from "./functions/isNonNegative.js";
export { isBigIntNonPositive, strictIsBigIntNonPositive } from "./functions/isNonPositive.js";
export { isBigIntNonZero, strictIsBigIntNonZero } from "./functions/isNonZero.js";
export { isOctal as isBigIntOctal } from "@type-check/guards";
export { strictIsBigIntOctal } from "./functions/isOctal.js";
export { isBigIntOdd, strictIsBigIntOdd } from "./functions/isOdd.js";
export { isBigIntPositive, strictIsBigIntPositive } from "./functions/isPositive.js";
export { isBigIntPowerOf, strictIsBigIntPowerOf } from "./functions/isPowerOf.js";
export { isBigIntPrime, strictIsBigIntPrime } from "./functions/isPrime.js";
export { bigIntLerp, strictBigIntLerp } from "./functions/lerp.js";
export { bigIntModulo, strictBigIntModulo } from "./functions/modulo.js";
export { bigIntUnequals, strictBigIntUnequals } from "./functions/unequals.js";
export { bigIntWrap, strictBigIntWrap } from "./functions/wrap.js";