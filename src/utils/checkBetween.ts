/**
 * Determines whether a given value falls within a specified range.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-14
 *
 * @param   {bigint}  value     - The bigint to be checked.
 * @param   {bigint}  start     - The lower bound of the range.
 * @param   {bigint}  end       - The upper bound of the range.
 * @param   {boolean} inclusive - Whether the range includes its boundaries.
 *                              If `true`, the range is inclusive (start and end are included).
 *                              If `false`, the range is exclusive (start and end are not included).
 *
 * @returns {boolean}           - Returns `true` if the value falls within the range, otherwise `false`.
 */
export function checkBetween(value: bigint, start: bigint, end: bigint, inclusive: boolean): boolean
{
  // Sort the values if necessary.
  if (start > end) {
    const tmp: bigint = start;
    start = end;
    end = tmp;
  }

  // Determine whether the range is inclusive or exclusive.
  return inclusive
    ? value >= start && value <= end
    : value > start && value < end;
}