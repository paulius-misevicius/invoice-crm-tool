import { Link, useNavigate } from "react-router";
import { ROUTES } from "../../constants";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import styles from "./Invoice.module.css";
import {
  useCreateInvoice,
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
import type { InvoiceResponse } from "../../types";

export const Invoice = () => {
  const seller = useCustomContext(SellerInfoContext);
  const { data: invoice, isNewInvoice } = useCustomContext(InvoiceInfoContext);
  const addSnackbar = useCustomContext(SnackbarContext);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { mutate: createMutation, isPending: isCreationPending } =
    useCreateInvoice();
  const { mutate: updateMutation, isPending: isUpdatePending } =
    useUpdateInvoice();
  const { mutate: downloadMutation, isPending: isDownloadPending } =
    useDownloadInvoice(
      `invoice-${invoice.seriesName}-${invoice.invoiceNumber}.pdf`,
    );

  const [values, setValues] = useState(invoice);
  const [isEditing, setIsEditing] = useState(false);

  const saveChanges = () => {
    if (isNewInvoice) return;

    if (JSON.stringify(invoice) === JSON.stringify(values) || isUpdatePending) {
      setIsEditing(false);
      return;
    }

    updateMutation(
      {
        invoiceId: invoice.id,
        request: values as InvoiceResponse,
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
    if (isNewInvoice) return;

    downloadMutation(invoice.id, {
      onError: (error) =>
        addSnackbar({
          message: `Download failed. ${error.message}`,
          type: "error",
        }),
    });
  };

  const createInvoice = () => {
    if (!values.customerId) return;

    createMutation(values, {
      onSuccess: (newInvoice) => {
        addSnackbar({
          message: "Invoice successfully created!",
          type: "success",
        });
        navigate(
          ROUTES.INVOICE.LINK({
            sellerId: seller.id,
            invoiceId: newInvoice.id,
          }),
        );
      },
      onError: (error) => {
        addSnackbar({
          message: `Failed to create. ${error.message}`,
          type: "error",
        });
      },
    });
  };

  return (
    <div className={styles.page}>
      <div className={styles.content}>
        {!isNewInvoice && (
          <Link
            className={styles.backButton}
            to={ROUTES.INVOICE_LIST.LINK({ sellerId: seller.id })}
          >
            <ChevronLeftIcon /> Back to list
          </Link>
        )}
        <div className={styles.header}>
          <h1>
            {isNewInvoice
              ? "New invoice"
              : `Invoice ${invoice.seriesName}-${invoice.invoiceNumber}`}
          </h1>
          {!isEditing && !isNewInvoice && (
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
          {invoice.updatedOn ? (
            <p>Last updated: {formatDate(invoice.updatedOn, "yyyy-MM-dd")}</p>
          ) : (
            <span />
          )}
          <div className={styles.actionButtons}>
            {isEditing || isNewInvoice ? (
              <>
                {isNewInvoice ? (
                  <Link
                    className={styles.cancelButton}
                    to={ROUTES.INVOICE_LIST.LINK({ sellerId: seller.id })}
                  >
                    Back
                  </Link>
                ) : (
                  <button
                    disabled={isUpdatePending}
                    onClick={cancelEditing}
                    className={styles.cancelButton}
                  >
                    Cancel
                  </button>
                )}
                {isNewInvoice ? (
                  <button
                    disabled={isCreationPending}
                    onClick={createInvoice}
                    className={styles.primaryButton}
                  >
                    {isCreationPending ? "Creating..." : "Create"}
                  </button>
                ) : (
                  <button
                    disabled={isUpdatePending}
                    onClick={saveChanges}
                    className={styles.primaryButton}
                  >
                    {isUpdatePending ? "Saving..." : "Save"}
                  </button>
                )}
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
