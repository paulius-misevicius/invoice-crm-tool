import type { Dispatch, ReactNode, SetStateAction } from "react";

export interface ModalProps {
  children: ReactNode;
  onSubmit: () => void;
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  title: string;
  submitText: string;
}
