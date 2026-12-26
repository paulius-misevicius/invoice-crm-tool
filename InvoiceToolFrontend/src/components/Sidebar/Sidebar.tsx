import { NavLink } from "react-router";
import { ROUTES } from "../../constants";
import styles from "./Sidebar.module.css";
import { useCustomContext } from "../../hooks";
import { SellerInfoContext } from "../../shells";

export const Sidebar = () => {
  const seller = useCustomContext(SellerInfoContext);

  return (
    <aside className={styles.sidebar}>
      <nav>
        <NavLink
          className={({ isActive }) => (isActive ? styles.active : "")}
          to={ROUTES.CUSTOMER_LIST.LINK({ sellerId: seller.id })}
        >
          Customers
        </NavLink>
        <NavLink
          className={({ isActive }) => (isActive ? styles.active : "")}
          to={ROUTES.INVOICE_LIST.LINK({ sellerId: seller.id })}
        >
          Invoices
        </NavLink>
      </nav>
      <button className={styles.accountButton}>Account</button>
    </aside>
  );
};
