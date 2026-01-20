/**
 * Defines a method on the BigInt object if it is not already defined.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {unknown}                     name  - The name of the method to be added to the BigInt object.
 * @param   {BigIntConstructor[unknown]}  fn    - The function implementation for the specified method.
 *
 * @returns {void}                        - Does not return any value.
 */
export function lenient<K extends keyof BigIntConstructor>(
  name: K,
  fn: BigIntConstructor[K]
): void {
  if (typeof BigInt[name] !== "function") {
    Object.defineProperty(BigInt, name, {
      value: fn,
      writable: false,
      configurable: false,
      enumerable: false
    });
  }
}

export type StrictNamespace = BigIntConstructor["Strict"];

let strictCache: StrictNamespace | null = null;

/**
 * Ensures that a strict namespace is available and initializes it if it does not already exist.
 *
 * If the strict namespace is not defined, this method creates an immutable and non-enumerable object
 * under `BigInt.Strict`. The result is cached for later calls.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @returns {StrictNamespace} - The strict namespace object, either newly created or retrieved from the cache.
 */
export function ensureStrictNamespace(): StrictNamespace
{
  if (strictCache)
    return strictCache;

  const maybeStrict: any = (BigInt as any).Strict;
  if (typeof maybeStrict !== "object" || maybeStrict === null)
  {
    Object.defineProperty(BigInt, "Strict", {
      value: Object.create(null),
      writable: false,
      configurable: false,
      enumerable: false
    });
  }

  strictCache = BigInt.Strict;
  return strictCache;
}

/**
 * Ensures that a strict implementation of a specified method is added to the namespace `BigInt.Strict`.
 * If the method does not already exist, it is defined with the provided implementation.
 *
 * @author  Roland Milto (https://roland.milto.de/)
 * @version 2026-01-20
 *
 * @param   {unknown}                               name  - The name of the method to be added to the strict namespace.
 * @param   {BigIntConstructor["Strict"][unknown]}  fn    - The implementation of the method to be added.
 *
 * @returns {void}                                  - No value is returned by this function.
 */
export function strict<K extends keyof BigIntConstructor["Strict"]>(
  name: K,
  fn: BigIntConstructor["Strict"][K]
): void {
  const Strict = ensureStrictNamespace();

  if (typeof Strict[name] !== "function") {
    Object.defineProperty(Strict, name, {
      value: fn,
      writable: false,
      configurable: false,
      enumerable: false
    });
  }
}