import { PARAM_RULES } from "../../constants";

export const LIMIT_OPTIONS = Object.values(PARAM_RULES.LIMIT.VALUES).filter(
  (option) => typeof option === "string",
);

export const NAV_PAGE_BREAKPOINT = 5;
