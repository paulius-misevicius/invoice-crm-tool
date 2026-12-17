import type { Dispatch, SetStateAction } from "react";

export const selectAllPageItems = <T>(
  pageItems: T & { id: number }[],
  setCollection: Dispatch<SetStateAction<Set<number>>>,
  itemCount: number,
  selectedItemCount: number,
) => {
  if (selectedItemCount < itemCount) {
    setCollection((prev) => {
      const allIds = new Set(prev);

      for (const item of pageItems) {
        allIds.add(item.id);
      }

      return allIds;
    });
  } else {
    setCollection((prev) => {
      const allIds = new Set(prev);

      for (const item of pageItems) {
        allIds.delete(item.id);
      }

      return allIds;
    });
  }
};
