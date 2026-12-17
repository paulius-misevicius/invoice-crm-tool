import { SearchField } from "../SearchField";
import styles from "./FilterBar.module.css";
import FilterIcon from "@mui/icons-material/FilterListAlt";
import type { FilterBarProps } from "./FilterBar.types";
import { FilterLabels } from "../FilterLabels";
import { PARAM_RULES, POSSIBLE_FILTERS } from "../../constants";
import RefreshIcon from "@mui/icons-material/Refresh";

export const FilterBar = ({ queryParams, setQueryParams }: FilterBarProps) => {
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

  const removeFilter = (name: string) => {
    const { AMOUNT, DATE } = PARAM_RULES;

    setQueryParams((prev) => {
      const updatedParams = new URLSearchParams(prev);

      switch (name) {
        case AMOUNT.NAME:
          updatedParams.delete(AMOUNT.MIN_AMOUNT.NAME);
          updatedParams.delete(AMOUNT.MAX_AMOUNT.NAME);
          break;
        case DATE.NAME:
          updatedParams.delete(DATE.DATE_FROM.NAME);
          updatedParams.delete(DATE.DATE_TO.NAME);
          break;
        default:
          updatedParams.delete(name);
      }

      return updatedParams;
    });
  };

  return (
    <>
      <SearchField />
      <div className={styles.barRightSide}>
        <div className={styles.filterLabels}>
          <FilterLabels
            activeFilters={activeFilters}
            removeFilter={removeFilter}
          />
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
