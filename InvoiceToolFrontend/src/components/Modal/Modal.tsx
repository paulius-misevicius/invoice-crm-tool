import { useEffect, useRef } from "react";
import type { ModalProps } from "./Modal.types";
import styles from "./Modal.module.css";

export const Modal = ({ children, isOpen, setIsOpen, title }: ModalProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog
      className={styles.modal}
      ref={dialogRef}
      onClose={() => setIsOpen(false)}
      closedby="any"
      aria-labelledby="modal-title"
    >
      <h1 id="modal-title">{title}</h1>
      {children}
    </dialog>
  );
};
