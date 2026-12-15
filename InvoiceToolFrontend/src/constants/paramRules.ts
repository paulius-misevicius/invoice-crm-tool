export const PARAM_RULES = {
  PAGE: {
    DEFAULT: "1",
    MIN: 1,
    MAX: Number.MAX_SAFE_INTEGER,
  },
  LIMIT: {
    DEFAULT: "10",
    MIN: 1,
    MAX: 100,
    ALLOWED_VALUES: ["5", "10", "25", "50", "100"],
  },
};
