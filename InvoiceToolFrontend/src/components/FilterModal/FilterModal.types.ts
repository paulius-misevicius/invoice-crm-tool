import type { Dispatch, SetStateAction } from "react";

export interface FilterModalProps {
  isModalOpen: boolean;
  setIsModalOpen: Dispatch<SetStateAction<boolean>>;
}
