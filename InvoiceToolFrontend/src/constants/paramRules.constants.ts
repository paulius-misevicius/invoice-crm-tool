import { isValidDate, isValidNumber, isValidString } from "../utils";

const PARAM_TYPES = {
  PAGINATION: "pagination",
  SORTING: "sorting",
  FILTERING: "filtering",
};

export const PARAM_RULES = {
  PAGE: {
    NAME: "page",
    TYPE: PARAM_TYPES.PAGINATION,
    VALUES: {
      DEFAULT: function () {
        return String(this.MIN);
      },
      MIN: 1,
      MAX: Number.MAX_SAFE_INTEGER,
    },
    VALIDATE: function (value: string) {
      const isValid = isValidNumber(value, this.VALUES.MIN, this.VALUES.MAX);
      return isValid ? value : this.VALUES.DEFAULT();
    },
    ALLOW_MULTIPLE: false,
  },
  LIMIT: {
    NAME: "limit",
    TYPE: PARAM_TYPES.PAGINATION,
    VALUES: {
      DEFAULT: function () {
        return this[10];
      },
      MIN: function () {
        return this[5];
      },
      MAX: function () {
        return this[100];
      },
      5: "5",
      10: "10",
      25: "25",
      50: "50",
      100: "100",
    },
    VALIDATE: function (value: string) {
      const isValid =
        isValidNumber(value, this.VALUES.MIN(), this.VALUES.MAX()) &&
        (Object.values(this.VALUES) as unknown[]).includes(value);
      return isValid ? value : this.VALUES.DEFAULT();
    },
    ALLOW_MULTIPLE: false,
  },
  SORT_BY: {
    NAME: "sortBy",
    TYPE: PARAM_TYPES.SORTING,
    VALUES: {
      DEFAULT: function () {
        return this.DATE;
      },
      SERIES: "series",
      NUMBER: "number",
      CUSTOMER: "customer",
      AMOUNT: "amount",
      DATE: "date",
    },
    VALIDATE: function (value: string) {
      const isValid = (Object.values(this.VALUES) as unknown[]).includes(value);
      return isValid ? value : this.VALUES.DEFAULT();
    },
    ALLOW_MULTIPLE: false,
  },
  SORT_ORDER: {
    NAME: "sortOrder",
    TYPE: PARAM_TYPES.SORTING,
    VALUES: {
      DEFAULT: function () {
        return this.DESCENDING;
      },
      DESCENDING: "desc",
      ASCENDING: "asc",
    },
    VALIDATE: function (value: string) {
      const isValid = (Object.values(this.VALUES) as unknown[]).includes(value);
      return isValid ? value : this.VALUES.DEFAULT();
    },
    ALLOW_MULTIPLE: false,
  },
  SERIES: {
    NAME: "series",
    TYPE: PARAM_TYPES.FILTERING,
    VALIDATE: function (value: string) {
      const isValid = isValidString(value);
      return isValid ? value : "";
    },
    ALLOW_MULTIPLE: true,
  },
  CUSTOMER: {
    NAME: "customer",
    TYPE: PARAM_TYPES.FILTERING,
    VALIDATE: function (value: string) {
      const isValid = isValidString(value);
      return isValid ? value : "";
    },
    ALLOW_MULTIPLE: false,
  },
  MIN_AMOUNT: {
    NAME: "minAmount",
    TYPE: PARAM_TYPES.FILTERING,
    VALUES: {
      MIN: 1,
      MAX: Number.MAX_SAFE_INTEGER,
    },
    VALIDATE: function (value: string) {
      const isValid = isValidNumber(value, this.VALUES.MIN, this.VALUES.MAX);
      return isValid ? value : "";
    },
    ALLOW_MULTIPLE: false,
  },
  MAX_AMOUNT: {
    NAME: "maxAmount",
    TYPE: PARAM_TYPES.FILTERING,
    VALUES: {
      MIN: 1,
      MAX: Number.MAX_SAFE_INTEGER,
    },
    VALIDATE: function (value: string) {
      const isValid = isValidNumber(value, this.VALUES.MIN, this.VALUES.MAX);
      return isValid ? value : "";
    },
    ALLOW_MULTIPLE: false,
  },
  DATE_FROM: {
    NAME: "dateFrom",
    TYPE: PARAM_TYPES.FILTERING,
    VALIDATE: function (value: string) {
      const isValid = isValidDate(value);
      return isValid ? value : "";
    },
    ALLOW_MULTIPLE: false,
  },
  DATE_TO: {
    NAME: "dateTo",
    TYPE: PARAM_TYPES.FILTERING,
    VALIDATE: function (value: string) {
      const isValid = isValidDate(value);
      return isValid ? value : "";
    },
    ALLOW_MULTIPLE: false,
  },
} as const;

export const POSSIBLE_FILTERS = Object.values(PARAM_RULES)
  .map((p) => {
    if (p.TYPE === PARAM_TYPES.FILTERING) return p.NAME;
  })
  .filter((p) => p != null);
