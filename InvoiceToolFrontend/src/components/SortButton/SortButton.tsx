import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import styles from "./SortButton.module.css";
import type { ReactNode } from "react";

export const SortButton = ({
  children,
  isExpanded,
}: {
  children: ReactNode;
  isExpanded: boolean;
}) => {
  return (
    <button className={styles.sortButton}>
      {children}
      {isExpanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
    </button>
  );
};
