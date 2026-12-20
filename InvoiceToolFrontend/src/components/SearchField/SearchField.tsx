import { useEffect, useState } from "react";
import styles from "./SearchField.module.css";
import SearchIcon from "@mui/icons-material/Search";
import { useCustomContext } from "../../hooks";
import { QueryParamsContext } from "../../shells";
import { PARAM_RULES } from "../../constants";

export const SearchField = () => {
  const { CUSTOMER } = PARAM_RULES;
  const { queryParams, updateQueryParams, removeQueryParams } =
    useCustomContext(QueryParamsContext);

  const [value, setValue] = useState(queryParams[CUSTOMER.NAME]);

  useEffect(() => {
    if (value === queryParams[CUSTOMER.NAME]) {
      return;
    }

    if (!value) {
      removeQueryParams(CUSTOMER.NAME);
      return;
    }

    const intervalId = setTimeout(() => {
      updateQueryParams({ [CUSTOMER.NAME]: value });
    }, 250);

    return () => clearTimeout(intervalId);
  }, [value, queryParams, CUSTOMER.NAME, updateQueryParams, removeQueryParams]);

  // oxlint-disable-next-line react/set-state-in-effect - Input loses focus on remount if parent "key" is used to keep values in sync
  useEffect(() => {
    setValue(queryParams[CUSTOMER.NAME]);
  }, [queryParams, CUSTOMER.NAME, setValue]);

  return (
    <div className={styles.searchField}>
      <label htmlFor="customer-search" className="sr-only">
        Search customers
      </label>
      <input
        value={value ?? ""}
        onChange={(e) => setValue(e.target.value)}
        className={styles.searchInput}
        id="customer-search"
        placeholder="Search customers..."
      />
      <SearchIcon className={styles.searchIcon} />
    </div>
  );
};
