import { Link } from "react-router";
import styles from "./List.module.css";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import type { ListRowProps } from "./List.types";

export const ListRow = ({
  children,
  style,
  id,
  to,
  isSelectMode,
  isSelected,
  handleSelect,
}: ListRowProps) => {
  return (
    <div className={styles.listRow}>
      <label className="sr-only" htmlFor="select-item">
        Select item
      </label>
      <input
        className={styles.checkbox}
        id="select-item"
        type="checkbox"
        checked={isSelected}
        onChange={() => handleSelect(id)}
      />
      <Link
        className={`${styles.listRowContent} ${styles.invoiceRow}`}
        style={{
          pointerEvents: isSelectMode ? "none" : undefined,
          ...style,
        }}
        to={to}
      >
        {children}
        <ChevronRightIcon
          className={`${styles.icon} ${isSelectMode ? "sr-only" : ""}`}
        />
      </Link>
    </div>
  );
};
