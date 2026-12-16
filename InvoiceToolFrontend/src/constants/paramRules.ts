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
  },
  SORT_BY: {
    NAME: "sortBy",
    VALUES: {
      ...VALUES.SORT_BY,
      DEFAULT: VALUES.SORT_BY.DATE,
    },
    ALLOWED_VALUES: Object.values(VALUES.SORT_BY),
  },
  SORT_ORDER: {
    NAME: "sortOrder",
    VALUES: {
      ...VALUES.SORT_ORDER,
      DEFAULT: VALUES.SORT_ORDER.DESCENDING,
    },
    ALLOWED_VALUES: Object.values(VALUES.SORT_ORDER),
  },
  SERIES: {
    NAME: "series",
  },
  CUSTOMER: {
    NAME: "customer",
  },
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
  DATE_FROM: {
    NAME: "dateFrom",
  },
  DATE_TO: {
    NAME: "dateTo",
  },
} as const;
