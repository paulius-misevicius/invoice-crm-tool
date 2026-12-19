import { PARAM_RULES } from "../../constants";
import { formatRange, joinRelatedQueryParams, toPascalCase } from "../../utils";
import styles from "./FilterLabels.module.css";
import type { FilterLabelProps } from "./FilterLabels.types";

export const FilterLabels = ({
  activeFilters,
  removeFilter,
}: FilterLabelProps) => {
  const groupedFilters = joinRelatedQueryParams(activeFilters);

  const { MIN_AMOUNT, MAX_AMOUNT, DATE_FROM, DATE_TO } = PARAM_RULES;

  return (
    <>
      {groupedFilters.map(([name, value]) => {
        const isArray = Array.isArray(value);
        const isObject = typeof value === "object" && !isArray;

        let toRemove = name;
        let displayName = name;
        let displayValue = value;

        if (isArray) {
          displayName = name;
          displayValue = value.join(", ");
        }
        if (isObject) {
          if (MIN_AMOUNT.NAME in value || MAX_AMOUNT.NAME in value) {
            toRemove = [MIN_AMOUNT.NAME, MAX_AMOUNT.NAME];
            displayName = name;
            displayValue = formatRange(
              "amount",
              value[MIN_AMOUNT.NAME],
              value[MAX_AMOUNT.NAME],
            );
          }
          if (DATE_FROM.NAME in value || DATE_TO.NAME in value) {
            toRemove = [DATE_FROM.NAME, DATE_TO.NAME];
            displayName = name;
            displayValue = formatRange(
              "date",
              value[DATE_FROM.NAME],
              value[DATE_TO.NAME],
            );
          }
        }

        return (
          <button
            key={name}
            onClick={() => removeFilter(toRemove)}
            className={styles.labelButton}
          >{`${toPascalCase(displayName)}: ${displayValue}`}</button>
        );
      })}
    </>
  );
};
