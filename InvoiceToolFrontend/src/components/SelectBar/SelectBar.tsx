import type { SelectBarProps } from "./SelectBar.types";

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
      <div>
        <button>Download</button>
        <button>Delete</button>
        <button onClick={cancelSelect}>Cancel</button>
      </div>
    </>
  );
};
