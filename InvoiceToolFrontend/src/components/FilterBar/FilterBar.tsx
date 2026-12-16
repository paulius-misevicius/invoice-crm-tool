import { SearchField } from "../SearchField";
import styles from "./FilterBar.module.css";
import FilterIcon from "@mui/icons-material/FilterListAlt";
import type { FilterBarProps } from "./FilterBar.types";
import { FilterLabels } from "../FilterLabels";

export const FilterBar = ({ queryParams }: FilterBarProps) => {
  return (
    <>
      <SearchField />
      <div className={styles.filterList}>
        <FilterLabels queryParams={queryParams} />
      </div>
      <button className={styles.filterButton}>
        <FilterIcon />
      </button>
    </>
  );
};
