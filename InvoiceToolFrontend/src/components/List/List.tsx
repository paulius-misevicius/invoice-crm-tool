import styles from "./List.module.css";
import type { ListProps } from "./List.types";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { SortButton } from "../SortButton";

export const List = ({
  labels,
  style,
  children,
  isSelected,
  handleSelectAll,
}: ListProps) => {
  return (
    <section className={styles.list}>
      <div className={`${styles.listRow} ${styles.labelRow}`}>
        <label className="sr-only" htmlFor="select-all">
          Select all items
        </label>
        <input
          className={styles.checkbox}
          id="select-all"
          type="checkbox"
          checked={isSelected}
          onChange={handleSelectAll}
        />
        <div className={styles.listRowContent} style={style}>
          {labels.map((label) => (
            <SortButton key={label} prop={label} />
          ))}
        </div>
        <ChevronRightIcon className={`${styles.icon} sr-only`} />
      </div>
      {children}
    </section>
  );
};
