/** Compile-time exhaustiveness check. Reaching it at runtime is a bug. */
export function assertNever(value: never, message = 'Unexpected value'): never {
  throw new Error(`${message}: ${String(value)}`);
}
