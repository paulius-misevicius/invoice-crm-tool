import { SearchField } from "../SearchField";
import styles from "./FilterBar.module.css";
import FilterIcon from "@mui/icons-material/FilterListAlt";
import type { FilterBarProps } from "./FilterBar.types";
import { FilterLabels } from "../FilterLabels";
import { POSSIBLE_FILTERS } from "../../constants";
import RefreshIcon from "@mui/icons-material/Refresh";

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
  const isFiltering = activeFilters.length > 0;

  return (
    <>
      <SearchField />
      <div className={styles.barRightSide}>
        <div className={styles.filterLabels}>
          <FilterLabels activeFilters={activeFilters} />
        </div>
        <div className={styles.filterButtons}>
          {isFiltering && (
            <button className={styles.clearButton}>
              <RefreshIcon /> Clear
            </button>
          )}
          <button
            className={`${styles.filterButton} ${isFiltering ? styles.active : ""}`}
          >
            <FilterIcon />
          </button>
        </div>
      </div>
    </>
  );
};
