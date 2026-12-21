import { NavLink } from "react-router";
import { ROUTES } from "../../constants";
import styles from "./Sidebar.module.css";

export const Sidebar = () => {
  return (
    <aside className={styles.sidebar}>
      <h2>logo</h2>
      <nav>
        <NavLink
          className={({ isActive }) => (isActive ? styles.active : "")}
          to={ROUTES.CUSTOMER_LIST.LINK()}
        >
          Customers
        </NavLink>
        <NavLink
          className={({ isActive }) => (isActive ? styles.active : "")}
          to={ROUTES.INVOICE_LIST.LINK()}
        >
          Invoices
        </NavLink>
      </nav>
    </aside>
  );
};
