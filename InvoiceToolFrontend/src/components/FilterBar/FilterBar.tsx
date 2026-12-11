import { SearchField } from "../SearchField";
import styles from "./FilterBar.module.css";
import FilterIcon from "@mui/icons-material/FilterListAlt";

export const FilterBar = () => {
  return (
    <>
      <SearchField />
      <button className={styles.filterButton}>
        <FilterIcon />
      </button>
    </>
  );
};
