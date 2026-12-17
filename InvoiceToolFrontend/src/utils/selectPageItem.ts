import type { Dispatch, SetStateAction } from "react";

export const selectPageItem = (
  collection: Set<number>,
  setCollection: Dispatch<SetStateAction<Set<number>>>,
  itemId: number,
) => {
  if (collection.has(itemId)) {
    setCollection((prev) => {
      const updatedSet = new Set(prev);
      updatedSet.delete(itemId);
      return updatedSet;
    });
  } else {
    setCollection((prev) => new Set(prev).add(itemId));
  }
};
