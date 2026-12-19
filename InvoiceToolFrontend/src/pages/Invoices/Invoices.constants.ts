import { PARAM_RULES } from "../../constants";
import { toPascalCase } from "../../utils";

export const LIST_PROPERTIES = Object.values(PARAM_RULES.SORT_BY.VALUES)
  .filter((prop) => typeof prop === "string")
  .map((prop) => toPascalCase(prop));
