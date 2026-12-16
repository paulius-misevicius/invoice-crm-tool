import type { SelectBarProps } from "./SelectBar.types";
import styles from "./SelectBar.module.css";

export const SelectBar = ({
  cancelSelect,
  selectedCount,
  totalCount,
}: SelectBarProps) => {
  return (
    <>
      <p>
        Selected {selectedCount} of {totalCount}
      </p>
      <div className={styles.buttons}>
        <button className={styles.actionButton}>Download</button>
        <button className={styles.actionButton}>Delete</button>
        <button onClick={cancelSelect} className={styles.cancelButton}>
          Cancel
        </button>
      </div>
    </>
  );
};
