import styles from "./SearchField.module.css";
import SearchIcon from "@mui/icons-material/Search";

export const SearchField = () => {
  return (
    <div className={styles.searchField}>
      <label htmlFor="customer-search" className="sr-only">
        Search customers
      </label>
      <input
        className={styles.searchInput}
        id="customer-search"
        placeholder="Search customers..."
      />
      <SearchIcon className={styles.searchIcon} />
    </div>
  );
};
