import { Link } from "react-router";
import { ROUTES } from "../../constants";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import styles from "./Invoice.module.css";
import { useCustomContext } from "../../hooks";
import { InvoiceInfoContext, SellerInfoContext } from "../../shells";
import { InvoiceFields, InvoicePreview } from "../../components";
import EditDocumentIcon from "@mui/icons-material/EditDocument";
import { useState } from "react";

export const Invoice = () => {
  const seller = useCustomContext(SellerInfoContext);
  const invoice = useCustomContext(InvoiceInfoContext);

  const [values, setValues] = useState(invoice);
  const [isEditing, setIsEditing] = useState(false);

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
        <InvoiceFields
          isEditing={isEditing}
          values={values}
          setValues={setValues}
        />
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
        <InvoicePreview values={values} />
      </div>
    </div>
  );
};
