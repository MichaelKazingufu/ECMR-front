/* eslint-disable @typescript-eslint/no-explicit-any */
export function deepMerge(base: any, over: any): any {
  if (over === undefined) return base;
  if (Array.isArray(over) || typeof over !== "object" || over === null) return over;
  const out: any = { ...(base ?? {}) };
  for (const k of Object.keys(over)) out[k] = deepMerge(base?.[k], over[k]);
  return out;
}
