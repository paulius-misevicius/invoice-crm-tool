import type { SelectBarProps } from "./SelectBar.types";
import styles from "./SelectBar.module.css";

export const SelectBar = ({
  handleDownload,
  isDownloadPending,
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
        <button
          disabled={isDownloadPending}
          onClick={handleDownload}
          className={styles.actionButton}
        >
          {isDownloadPending ? "Downloading..." : "Download"}
        </button>
        <button
          disabled={isDownloadPending}
          onClick={cancelSelect}
          className={styles.cancelButton}
        >
          Cancel
        </button>
      </div>
    </>
  );
};
