const VALUES = {
  LIMIT: {
    5: "5",
    10: "10",
    25: "25",
    50: "50",
    100: "100",
  },
  SORT_BY: {
    SERIES: "series",
    NUMBER: "number",
    CUSTOMER: "customer",
    AMOUNT: "amount",
    DATE: "date",
  },
  SORT_ORDER: {
    DESCENDING: "desc",
    ASCENDING: "asc",
  },
};

export const PARAM_RULES = {
  PAGE: {
    NAME: "page",
    MIN: 1,
    MAX: Number.MAX_SAFE_INTEGER,
    VALUES: {
      DEFAULT: "1",
    },
    PARAM_TYPE: "pagination",
  },
  LIMIT: {
    NAME: "limit",
    MIN: 1,
    MAX: 100,
    VALUES: {
      ...VALUES.LIMIT,
      DEFAULT: VALUES.LIMIT[10],
    },
    ALLOWED_VALUES: Object.values(VALUES.LIMIT),
    PARAM_TYPE: "pagination",
  },
  SORT_BY: {
    NAME: "sortBy",
    VALUES: {
      ...VALUES.SORT_BY,
      DEFAULT: VALUES.SORT_BY.DATE,
    },
    ALLOWED_VALUES: Object.values(VALUES.SORT_BY),
    PARAM_TYPE: "sort",
  },
  SORT_ORDER: {
    NAME: "sortOrder",
    VALUES: {
      ...VALUES.SORT_ORDER,
      DEFAULT: VALUES.SORT_ORDER.DESCENDING,
    },
    ALLOWED_VALUES: Object.values(VALUES.SORT_ORDER),
    PARAM_TYPE: "sort",
  },
  SERIES: {
    NAME: "series",
    PARAM_TYPE: "filter",
  },
  CUSTOMER: {
    NAME: "customer",
    PARAM_TYPE: "filter",
  },
  AMOUNT: {
    MIN_AMOUNT: {
      NAME: "minAmount",
      MIN: 1,
      MAX: Number.MAX_SAFE_INTEGER,
    },
    MAX_AMOUNT: {
      NAME: "maxAmount",
      MIN: 1,
      MAX: Number.MAX_SAFE_INTEGER,
    },
    PARAM_TYPE: "filter",
    NAME: "amount",
  },
  DATE: {
    DATE_FROM: {
      NAME: "dateFrom",
    },
    DATE_TO: {
      NAME: "dateTo",
    },
    PARAM_TYPE: "filter",
    NAME: "date",
  },
} as const;

export const POSSIBLE_FILTERS = Object.values(PARAM_RULES)
  .map(({ NAME, PARAM_TYPE }) => {
    if (PARAM_TYPE !== "filter") return;

    return NAME;
  })
  .filter(Boolean) as string[];
