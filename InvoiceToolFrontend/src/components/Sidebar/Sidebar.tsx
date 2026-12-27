import { NavLink } from "react-router";
import { ROUTES } from "../../constants";
import styles from "./Sidebar.module.css";
import { useCustomContext } from "../../hooks";
import { SellerInfoContext } from "../../shells";
import PeopleIcon from "@mui/icons-material/People";
import LibraryBooksIcon from "@mui/icons-material/LibraryBooks";
import SettingsIcon from "@mui/icons-material/Settings";

export const Sidebar = () => {
  const seller = useCustomContext(SellerInfoContext);

  return (
    <aside className={styles.sidebar}>
      <nav>
        <NavLink
          className={({ isActive }) => (isActive ? styles.active : "")}
          to={ROUTES.CUSTOMER_LIST.LINK({ sellerId: seller.id })}
        >
          <PeopleIcon />
          Customers
        </NavLink>
        <NavLink
          className={({ isActive }) => (isActive ? styles.active : "")}
          to={ROUTES.INVOICE_LIST.LINK({ sellerId: seller.id })}
        >
          <LibraryBooksIcon />
          Invoices
        </NavLink>
      </nav>
      <button className={styles.accountButton}>
        <SettingsIcon />
        Account
      </button>
    </aside>
  );
};
