import { Link } from "react-router";
import { ROUTES } from "../../constants";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import styles from "./Invoice.module.css";
import { useCustomContext } from "../../hooks";
import { SellerInfoContext } from "../../shells";

export const Invoice = () => {
  const seller = useCustomContext(SellerInfoContext);

  return (
    <>
      <Link
        className={styles.backButton}
        to={ROUTES.INVOICE_LIST.LINK({ sellerId: seller.id })}
      >
        <ChevronLeftIcon /> Back to list
      </Link>
      <h1>My invoice</h1>
      <section>Seller:</section>
    </>
  );
};
