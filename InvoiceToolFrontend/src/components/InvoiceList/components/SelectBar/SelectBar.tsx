export const SelectBar = ({
  selectedCount,
  totalCount,
}: {
  selectedCount: number;
  totalCount: number;
}) => {
  return (
    <>
      <p>
        Selected {selectedCount} of {totalCount}
      </p>
      <div>
        <button>Download</button>
        <button>Delete</button>
        <button>Cancel</button>
      </div>
    </>
  );
};
