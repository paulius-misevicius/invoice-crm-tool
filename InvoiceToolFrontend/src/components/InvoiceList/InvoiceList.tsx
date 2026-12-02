import { SearchField } from "./components/SearchField";
import styles from "./InvoiceList.module.css";
import FilterIcon from "@mui/icons-material/FilterListAlt";
import { ListRow } from "./components/ListRow";
import { ROUTES } from "../../constants";
import { invoiceData } from "./mockData";
import { useState } from "react";

export const InvoiceList = () => {
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const isSelectMode = selectedIds.size > 0;

  const handleSelect = (id: number) => {
    if (selectedIds.has(id)) {
      setSelectedIds((prev) => {
        prev.delete(id);
        return new Set(prev);
      });
    } else {
      setSelectedIds((prev) => new Set(prev).add(id));
    }
  };

  console.log(selectedIds);
  return (
    <div className={styles.page}>
      <header className={styles.headerSection}>
        <h1>All invoices</h1>
        <button>Create new</button>
      </header>
      <section className={styles.filterSection}>
        <SearchField />
        <button className={styles.filterButton}>
          <FilterIcon />
        </button>
      </section>
      <section className={styles.listSection}>
        <div className={styles.invoiceList}>
          {invoiceData.map((item) => (
            <ListRow
              isSelectMode={isSelectMode}
              handleSelect={handleSelect}
              id={item.id}
              key={item.id}
              isSelected={selectedIds.has(item.id)}
              className={styles.invoiceRow}
              to={ROUTES.HOME}
            >
              <p>{item.series}</p>
              <p>{item.invoiceNumber}</p>
              <p>{item.name}</p>
              <p>{item.amount} EUR</p>
              <p>{item.date}</p>
            </ListRow>
          ))}
        </div>
      </section>
    </div>
  );
};
