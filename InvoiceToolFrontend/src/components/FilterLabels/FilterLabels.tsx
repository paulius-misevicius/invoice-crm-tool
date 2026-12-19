import { toPascalCase } from "../../utils";
import styles from "./FilterLabels.module.css";
import type { FilterLabelProps } from "./FilterLabels.types";

export const FilterLabels = ({
  activeFilters,
  removeFilter,
}: FilterLabelProps) => {
  return (
    <>
      {activeFilters.map(([name, value]) => {
        const isArray = Array.isArray(value);

        return (
          <button
            key={name}
            onClick={() => removeFilter(name)}
            className={styles.labelButton}
          >{`${toPascalCase(name)}: ${isArray ? value.join(", ") : value}`}</button>
        );
      })}
    </>
  );
};
