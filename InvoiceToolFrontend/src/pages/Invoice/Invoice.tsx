import { Link } from "react-router";
import { ROUTES } from "../../constants";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import styles from "./Invoice.module.css";
import {
  useCustomContext,
  useDownloadInvoice,
  useUpdateInvoice,
} from "../../hooks";
import { InvoiceInfoContext, SellerInfoContext } from "../../shells";
import {
  InvoiceFields,
  InvoicePreview,
  SnackbarContext,
} from "../../components";
import EditDocumentIcon from "@mui/icons-material/EditDocument";
import DownloadIcon from "@mui/icons-material/Download";
import { useState } from "react";
import { formatDate } from "date-fns";
import { useQueryClient } from "@tanstack/react-query";

export const Invoice = () => {
  const seller = useCustomContext(SellerInfoContext);
  const invoice = useCustomContext(InvoiceInfoContext);
  const addSnackbar = useCustomContext(SnackbarContext);
  const queryClient = useQueryClient();

  const { mutate: updateMutation, isPending: isUpdatePending } =
    useUpdateInvoice();
  const { mutate: downloadMutation, isPending: isDownloadPending } =
    useDownloadInvoice(
      `invoice-${invoice.seriesName}-${invoice.invoiceNumber}.pdf`,
    );

  const [values, setValues] = useState(invoice);
  const [isEditing, setIsEditing] = useState(false);

  const saveChanges = () => {
    if (JSON.stringify(invoice) === JSON.stringify(values) || isUpdatePending) {
      setIsEditing(false);
      return;
    }

    updateMutation(
      {
        invoiceId: invoice.id,
        request: values,
      },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({
            queryKey: ["get-invoice", invoice.id],
          });
          setIsEditing(false);
          addSnackbar({
            message: "Invoice successfully updated!",
            type: "success",
          });
        },
        onError(error) {
          addSnackbar({
            message: `Update failed. ${error.message}`,
            type: "error",
          });
        },
      },
    );
  };

  const cancelEditing = () => {
    if (JSON.stringify(invoice) !== JSON.stringify(values)) {
      setValues(invoice);
    }
    setIsEditing(false);
  };

  const downloadInvoice = () => {
    downloadMutation(invoice.id, {
      onError: (error) =>
        addSnackbar({
          message: `Download failed. ${error.message}`,
          type: "error",
        }),
    });
  };

  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <Link
          className={styles.backButton}
          to={ROUTES.INVOICE_LIST.LINK({ sellerId: seller.id })}
        >
          <ChevronLeftIcon /> Back to list
        </Link>
        <div className={styles.header}>
          <h1>{`Invoice ${invoice.seriesName}-${invoice.invoiceNumber}`}</h1>
          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className={styles.editButton}
            >
              <EditDocumentIcon /> Edit
            </button>
          )}
        </div>
        <InvoiceFields
          isEditing={isEditing}
          values={values}
          setValues={setValues}
        />
        <div className={styles.footer}>
          {invoice.updatedOn && (
            <p>Last updated: {formatDate(invoice.updatedOn, "yyyy-MM-dd")}</p>
          )}
          <div className={styles.actionButtons}>
            {isEditing ? (
              <>
                <button
                  disabled={isUpdatePending}
                  onClick={cancelEditing}
                  className={styles.cancelButton}
                >
                  Cancel
                </button>
                <button
                  disabled={isUpdatePending}
                  onClick={saveChanges}
                  className={styles.primaryButton}
                >
                  {isUpdatePending ? "Saving..." : "Save"}
                </button>
              </>
            ) : (
              <button
                disabled={isDownloadPending || isUpdatePending}
                onClick={downloadInvoice}
                className={styles.primaryButton}
              >
                <DownloadIcon />
                {isDownloadPending ? "Downloading..." : "Download"}
              </button>
            )}
          </div>
        </div>
      </div>
      <InvoicePreview values={values} />
    </div>
  );
};
