import styles from "./FilterBar.module.css";
import FilterIcon from "@mui/icons-material/FilterListAlt";
import type { FilterBarProps } from "./FilterBar.types";
import RefreshIcon from "@mui/icons-material/Refresh";
import { getActiveFilters } from "../../utils";
import { POSSIBLE_FILTERS } from "../../constants";
import { SearchField } from "../SearchField";
import { FilterLabels } from "../FilterLabels";
import { useCustomContext } from "../../hooks";
import { QueryParamsContext } from "../../shells";

export const FilterBar = ({ toggleModal }: FilterBarProps) => {
  const { queryParams, removeQueryParams } =
    useCustomContext(QueryParamsContext);

  const activeFilters = getActiveFilters(Object.entries(queryParams));
  const isFiltering = activeFilters.length > 0;

  const removeFilter = (name: string | string[]) => removeQueryParams(name);

  const removeAllFilters = () => {
    removeQueryParams(POSSIBLE_FILTERS);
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
            <button onClick={removeAllFilters} className={styles.clearButton}>
              <RefreshIcon /> Clear
            </button>
          )}
          <button
            className={`${styles.filterButton} ${isFiltering ? styles.active : ""}`}
            onClick={toggleModal}
          >
            <FilterIcon />
          </button>
        </div>
      </div>
    </>
  );
};
