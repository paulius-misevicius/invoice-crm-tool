import { SearchField } from "../SearchField";
import styles from "./FilterBar.module.css";
import FilterIcon from "@mui/icons-material/FilterListAlt";
import type { FilterBarProps } from "./FilterBar.types";
import { toPascalCase } from "../../utils";
import { getCurrentFilters } from "./getCurrentFilters";

export const FilterBar = ({ queryParams }: FilterBarProps) => {
  const filters = getCurrentFilters(queryParams);

  return (
    <>
      <SearchField />
      <div className={styles.filterList}>
        {filters.map(({ name, value }) => (
          <p key={name}>
            {toPascalCase(name)}: {value}
          </p>
        ))}
      </div>
      <button className={styles.filterButton}>
        <FilterIcon />
      </button>
    </>
  );
};
