import type { PARAM_RULES } from "../constants";

type ParamRules = typeof PARAM_RULES;

export type QueryParams = {
  [K in keyof ParamRules as ParamRules[K]["NAME"]]?: ParamRules[K]["ALLOW_MULTIPLE"] extends true
    ? string | string[]
    : string;
};
