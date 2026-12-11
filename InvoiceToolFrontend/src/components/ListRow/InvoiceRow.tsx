import styles from "./ListRow.module.css";
import { Link } from "react-router";
import type { InvoiceRowProps } from "./ListRow.types";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

export const InvoiceRow = ({
  id,
  children,
  isSelected,
  isSelectMode,
  handleSelect,
  to,
  className,
}: InvoiceRowProps) => {
  return (
    <div className={`${styles.listRow} ${className ?? ""}`}>
      <label className="sr-only" htmlFor="select-invoice">
        Select invoice
      </label>
      <input
        className={styles.checkbox}
        id="select-invoice"
        type="checkbox"
        checked={isSelected}
        onChange={() => handleSelect(id)}
      />
      <Link
        className={`${styles.listRowContent} ${styles.invoiceRow}`}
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
