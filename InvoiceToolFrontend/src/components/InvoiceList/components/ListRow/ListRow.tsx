import styles from "./ListRow.module.css";
import { Link } from "react-router";
import type { ListRowProps } from "./ListRow.types";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

export const ListRow = ({
  id,
  children,
  isSelected,
  isSelectMode,
  handleSelect,
  to,
  className,
}: ListRowProps) => {
  return (
    <div className={`${styles.listRow} ${className ?? ""}`}>
      <label className="sr-only" htmlFor="select-all">
        Select all items
      </label>
      <input
        className={styles.checkbox}
        id="select-all"
        type="checkbox"
        checked={isSelected}
        onChange={() => handleSelect(id)}
      />
      <Link
        className={styles.listRowContent}
        style={{
          pointerEvents: isSelectMode ? "none" : undefined,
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
