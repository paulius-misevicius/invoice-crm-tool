import styles from "./ListRow.module.css";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import type { LabelRowProps } from "./ListRow.types";

export const LabelRow = ({
  children,
  isSelected,
  handleSelectAll,
  className,
}: LabelRowProps) => {
  return (
    <div className={`${styles.listRow} ${className ?? ""}`}>
      <label className="sr-only" htmlFor="select-all">
        Select all invoices
      </label>
      <input
        className={styles.checkbox}
        id="select-all"
        type="checkbox"
        checked={isSelected}
        onChange={handleSelectAll}
      />
      <div className={styles.listRowContent}>{children}</div>
      <ChevronRightIcon className={`${styles.icon} sr-only`} />
    </div>
  );
};
