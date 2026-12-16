import { SearchField } from "../SearchField";
import styles from "./FilterBar.module.css";
import FilterIcon from "@mui/icons-material/FilterListAlt";
import type { FilterBarProps } from "./FilterBar.types";
import { FilterLabels } from "../FilterLabels";
import { POSSIBLE_FILTERS } from "../../constants";

export const FilterBar = ({ queryParams }: FilterBarProps) => {
  const activeFilters = Object.entries(queryParams).filter(([key, value]) => {
    const isEmptyArray = Array.isArray(value) && value.length < 1;
    const isEmptyObject =
      value &&
      typeof value === "object" &&
      Object.values(value).every((item) => item === null);

    return (
      value && !isEmptyArray && !isEmptyObject && POSSIBLE_FILTERS.includes(key)
    );
  });

  return (
    <>
      <SearchField />
      <div className={styles.filterList}>
        <FilterLabels activeFilters={activeFilters} />
      </div>
      <button
        className={`${styles.filterButton} ${activeFilters.length > 0 ? styles.active : ""}`}
      >
        <FilterIcon />
      </button>
    </>
  );
};
