import styles from "./InvoiceList.module.css";
import { InvoiceRow, LabelRow } from "./components/ListRow";
import { ROUTES } from "../../constants";
import { invoiceData } from "./mockData";
import { useState } from "react";
import { SelectBar } from "./components/SelectBar";
import { FilterBar } from "./components/FilterBar";
import { LIST_PROPERTIES } from "./InvoiceList.constants";
import { SortButton } from "./components/SortButton";

export const InvoiceList = () => {
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());

  const totalCount = invoiceData.length;
  const selectedCount = selectedIds.size;
  const isSelectMode = selectedCount > 0;

  const cancelSelect = () => {
    setSelectedIds(new Set());
  };
  const handleSelect = (id: number) => {
    if (selectedIds.has(id)) {
      setSelectedIds((prev) => {
        const updatedSet = new Set(prev);
        updatedSet.delete(id);
        return updatedSet;
      });
    } else {
      setSelectedIds((prev) => new Set(prev).add(id));
    }
  };
  const handleSelectAll = () => {
    if (selectedCount < totalCount) {
      const allIds = new Set<number>();

      for (const invoice of invoiceData) {
        allIds.add(invoice.id);
      }

      setSelectedIds(allIds);
    } else {
      cancelSelect();
    }
  };

  return (
    <div className={styles.page}>
      <header className={styles.headerSection}>
        <h1>All invoices</h1>
        <button>Create new</button>
      </header>
      <section className={styles.filterSection}>
        {isSelectMode ? (
          <SelectBar
            cancelSelect={cancelSelect}
            selectedCount={selectedCount}
            totalCount={totalCount}
          />
        ) : (
          <FilterBar />
        )}
      </section>
      <section className={styles.listSection}>
        <LabelRow
          className={styles.labelRow}
          isSelected={selectedCount === totalCount}
          handleSelectAll={handleSelectAll}
        >
          {LIST_PROPERTIES.map((prop) => (
            <SortButton key={prop} isExpanded={false}>
              {prop}
            </SortButton>
          ))}
        </LabelRow>
        <div className={styles.invoiceList}>
          {invoiceData.map((item) => (
            <InvoiceRow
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
            </InvoiceRow>
          ))}
        </div>
      </section>
    </div>
  );
};
