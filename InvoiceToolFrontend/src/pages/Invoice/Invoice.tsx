import { Link, useParams } from "react-router";
import { ROUTES } from "../../constants";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import styles from "./Invoice.module.css";
import { useCustomContext, useGetInvoice } from "../../hooks";
import { SellerInfoContext } from "../../shells";
import { isValidNumber } from "../../utils";
import { InvoiceFields, InvoicePreview } from "../../components";
import EditDocumentIcon from "@mui/icons-material/EditDocument";
import { useState } from "react";

export const Invoice = () => {
  const seller = useCustomContext(SellerInfoContext);
  const { invoiceId } = useParams();
  const [isEditing, setIsEditing] = useState(false);

  if (!invoiceId || !isValidNumber(invoiceId, 1, Number.MAX_SAFE_INTEGER)) {
    return <h1>Invalid invoice ID</h1>;
  }

  const { data, isError, isPending } = useGetInvoice(invoiceId);

  if (isError || isPending || !data) {
    return <h1>...</h1>;
  }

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
          <h1>My invoice</h1>
          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className={styles.editButton}
            >
              <EditDocumentIcon /> Edit
            </button>
          )}
        </div>
        <InvoiceFields isEditing={isEditing} invoice={data} />
        {isEditing && (
          <div className={styles.actionButtons}>
            <button
              onClick={() => setIsEditing(false)}
              className={styles.cancelButton}
            >
              Cancel
            </button>
            <button className={styles.saveButton}>Save</button>
          </div>
        )}
      </div>
      <div className={styles.preview}>
        <InvoicePreview />
      </div>
    </div>
  );
};
