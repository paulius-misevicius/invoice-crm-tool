import MUISnackbar, { type SnackbarCloseReason } from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import { useState, type SyntheticEvent } from "react";
import type { SnackbarProps, SnackProps } from "./SnackbarProvider.types";
import styles from "./SnackbarProvider.module.css";
import { SnackbarContext } from "./SnackbarContext";

export const SnackbarProvider = ({ children }: SnackbarProps) => {
  const [isOpen, setIsOpen] = useState(true);
  const [snack, setSnack] = useState<SnackProps | null>(null);

  const handleClose = (
    _: SyntheticEvent | Event,
    reason?: SnackbarCloseReason,
  ) => {
    if (reason === "clickaway") {
      return;
    }

    setIsOpen(false);
    setSnack(null);
  };

  const addSnackbar = ({ message, type }: SnackProps) => {
    setIsOpen(true);
    setSnack({
      message,
      type,
    });
  };

  return (
    <SnackbarContext.Provider value={addSnackbar}>
      {children}
      {snack && (
        <MUISnackbar
          className={styles.snackbar}
          open={isOpen}
          onClose={handleClose}
          autoHideDuration={6000}
        >
          <Alert
            onClose={handleClose}
            severity={snack.type}
            variant="filled"
            sx={{ width: "100%" }}
          >
            {snack.message}
          </Alert>
        </MUISnackbar>
      )}
    </SnackbarContext.Provider>
  );
};
