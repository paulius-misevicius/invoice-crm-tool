import { PARAM_RULES, POSSIBLE_FILTERS } from "../../constants";
import type { QueryParams } from "../../types";
import { formatAmount, formatRange, toPascalCase } from "../../utils";

export const FilterLabels = ({ queryParams }: { queryParams: QueryParams }) => {
  const arr = Object.entries(queryParams).filter(([key]) =>
    POSSIBLE_FILTERS.includes(key),
  );

  const { AMOUNT, DATE } = PARAM_RULES;

  return (
    <>
      {arr.map(([name, value]) => {
        const isArray = Array.isArray(value);
        const isObject = value && typeof value === "object";
        const isEmptyArray = isArray && value.length < 1;
        const isEmptyObject =
          isObject && Object.values(value).every((item) => item === null);

        if (!value || isEmptyArray || isEmptyObject) return;

        let displayValue;

        if (isObject && AMOUNT.MIN_AMOUNT.NAME in value) {
          displayValue = formatRange(
            "amount",
            value[AMOUNT.MIN_AMOUNT.NAME],
            value[AMOUNT.MAX_AMOUNT.NAME],
            formatAmount,
          );
        } else if (isObject && DATE.DATE_FROM.NAME in value) {
          displayValue = formatRange(
            "date",
            value[DATE.DATE_FROM.NAME],
            value[DATE.DATE_TO.NAME],
          );
        } else displayValue = value;

        if (displayValue == null) return;

        return (
          <button
            key={name}
          >{`${toPascalCase(name)}: ${isArray ? value.join(", ") : displayValue}`}</button>
        );
      })}
    </>
  );
};
