export interface PaginationButtonProps {
  variant?: "single" | "double";
  direction: "left" | "right";
  ariaLabel: string;
  onClick: () => void;
  disabled: boolean;
}
