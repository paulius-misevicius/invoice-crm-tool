import { useCustomContext } from "../../hooks";
import { SellerInfoContext } from "../../shells";
import styles from "./Header.module.css";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

export const Header = () => {
  const seller = useCustomContext(SellerInfoContext);

  return (
    <header className={styles.header}>
      <h2>logo</h2>
      <button className={styles.sellerButton}>
        {seller.name} <ExpandMoreIcon />
      </button>
    </header>
  );
};
