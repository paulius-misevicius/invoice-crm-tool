import { PARAM_RULES } from "../constants";

export const getDefaultParams = () => {
  const { PAGE, LIMIT, SORT_BY, SORT_ORDER } = PARAM_RULES;
  const defaultParams = {
    [PAGE.NAME]: PAGE.VALUES.DEFAULT(),
    [LIMIT.NAME]: LIMIT.VALUES.DEFAULT(),
    [SORT_BY.NAME]: SORT_BY.VALUES.DEFAULT(),
    [SORT_ORDER.NAME]: SORT_ORDER.VALUES.DEFAULT(),
  };

  return new URLSearchParams(defaultParams);
};
