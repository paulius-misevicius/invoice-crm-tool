import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import styles from "./SortButton.module.css";
import type { SortButtonProps } from "./SortButton.types";
import SwapVertIcon from "@mui/icons-material/SwapVert";
import { PARAM_RULES } from "../../constants";
import { useCustomContext } from "../../hooks";
import { QueryParamContext } from "../../pages";

export const SortButton = ({ prop }: SortButtonProps) => {
  const { queryParams, setQueryParams } = useCustomContext(QueryParamContext);

  const { SORT_BY, SORT_ORDER } = PARAM_RULES;
  const sortOrder = queryParams[SORT_ORDER.NAME];
  const isActive = prop.toLowerCase() === queryParams[SORT_BY.NAME];

  let activeIcon;
  switch (sortOrder) {
    case SORT_ORDER.VALUES.DESCENDING:
      activeIcon = <ExpandMoreIcon />;
      break;
    case SORT_ORDER.VALUES.ASCENDING:
      activeIcon = <ExpandLessIcon />;
      break;
  }

  const handleClick = () => {
    setQueryParams((prev) => {
      const updatedParams = new URLSearchParams(prev);

      updatedParams.set(SORT_BY.NAME, prop.toLowerCase());
      isActive
        ? updatedParams.set(
            SORT_ORDER.NAME,
            sortOrder === SORT_ORDER.VALUES.DESCENDING
              ? SORT_ORDER.VALUES.ASCENDING
              : SORT_ORDER.VALUES.DESCENDING,
          )
        : updatedParams.set(SORT_ORDER.NAME, SORT_ORDER.VALUES.DEFAULT);

      return updatedParams;
    });
  };

  return (
    <button className={styles.sortButton} onClick={handleClick}>
      {prop}
      {isActive ? activeIcon : <SwapVertIcon className={styles.defaultIcon} />}
    </button>
  );
};
