import type { PaginationButtonProps } from "./PaginationButton.types";
import SingleChevron from "@mui/icons-material/ChevronRight";
import DoubleChevron from "@mui/icons-material/DoubleArrow";
import styles from "./PaginationButton.module.css";

export const PaginationButton = ({
  variant = "single",
  direction,
  ariaLabel,
  onClick,
  disabled,
}: PaginationButtonProps) => {
  const iconStyles = direction === "left" ? styles.displayLeft : "";

  let icon;
  switch (variant) {
    case "single":
      icon = <SingleChevron className={iconStyles} />;
      break;
    case "double":
      icon = <DoubleChevron className={iconStyles} />;
      break;
  }

  return (
    <button
      className={styles.button}
      aria-label={ariaLabel}
      onClick={onClick}
      disabled={disabled}
    >
      {icon}
    </button>
  );
};
