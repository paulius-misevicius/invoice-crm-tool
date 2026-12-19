import { useEffect, useRef } from "react";
import type { ModalProps } from "./Modal.types";
import styles from "./Modal.module.css";

export const Modal = ({
  children,
  onSubmit,
  isOpen,
  setIsOpen,
  title,
  submitText,
}: ModalProps) => {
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
      <h2 id="modal-title">{title}</h2>
      {children}
      <div className={styles.buttonGroup}>
        <button
          className={styles.cancelButton}
          onClick={() => setIsOpen(false)}
        >
          Cancel
        </button>
        <button className={styles.submitButton} onClick={onSubmit}>
          {submitText}
        </button>
      </div>
    </dialog>
  );
};
