import type { PARAM_RULES } from "../constants";

type ExtractNames<T> = T extends readonly unknown[]
  ? never
  : T extends (...args: any[]) => any
    ? never
    : T extends object
      ?
          | ("NAME" extends keyof T ? T["NAME"] : never)
          | {
              [K in keyof T]: ExtractNames<T[K]>;
            }[keyof T]
      : never;

export type ParamName = ExtractNames<typeof PARAM_RULES>;
