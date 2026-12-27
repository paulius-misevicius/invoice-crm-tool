import { Link, useParams } from "react-router";
import { ROUTES } from "../../constants";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import styles from "./Invoice.module.css";
import { useCustomContext, useGetInvoice } from "../../hooks";
import { SellerInfoContext } from "../../shells";
import { isValidNumber } from "../../utils";
import { InvoiceFields } from "../../components";

export const Invoice = () => {
  const seller = useCustomContext(SellerInfoContext);
  const { invoiceId } = useParams();

  if (!invoiceId || !isValidNumber(invoiceId, 1, Number.MAX_SAFE_INTEGER)) {
    return <h1>Invalid invoice ID</h1>;
  }

  const { data, isError, isPending } = useGetInvoice(invoiceId);

  if (isError || isPending || !data) {
    return <h1>...</h1>;
  }

  return (
    <>
      <Link
        className={styles.backButton}
        to={ROUTES.INVOICE_LIST.LINK({ sellerId: seller.id })}
      >
        <ChevronLeftIcon /> Back to list
      </Link>
      <h1 className={styles.heading}>My invoice</h1>
      <InvoiceFields invoice={data} />
    </>
  );
};
