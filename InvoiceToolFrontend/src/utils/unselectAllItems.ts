import type { Dispatch, SetStateAction } from "react";

export const unselectAllItems = (
  setCollection: Dispatch<SetStateAction<Set<number>>>,
) => {
  setCollection(new Set());
};
