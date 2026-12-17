import { PARAM_RULES } from "../../constants";
import { formatAmount, formatRange, toPascalCase } from "../../utils";
import styles from "./FilterLabels.module.css";
import type { FilterLabelProps } from "./FilterLabels.types";

export const FilterLabels = ({
  activeFilters,
  removeFilter,
}: FilterLabelProps) => {
  const { AMOUNT, DATE } = PARAM_RULES;

  return (
    <>
      {activeFilters.map(([name, value]) => {
        const isArray = Array.isArray(value);
        const isObject = value && typeof value === "object";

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
            onClick={() => removeFilter(name)}
            className={styles.labelButton}
          >{`${toPascalCase(name)}: ${isArray ? value.join(", ") : displayValue}`}</button>
        );
      })}
    </>
  );
};
