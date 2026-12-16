import { PARAM_RULES } from "../../constants";
import { toPascalCase } from "../../utils";

export const LIST_PROPERTIES = PARAM_RULES.SORT_BY.ALLOWED_VALUES.map((prop) =>
  toPascalCase(prop),
);
