import styles from "./Invoices.module.css";
import { InvoiceRow, LabelRow } from "../../components/ListRow";
import { ROUTES } from "../../constants";
import { useState } from "react";
import { SelectBar } from "../../components/SelectBar";
import { FilterBar } from "../../components/FilterBar";
import { LIST_PROPERTIES } from "./Invoices.constants";
import { SortButton } from "../../components/SortButton";
import { useGetSellerInvoices, useInvoiceQueryParams } from "../../hooks";
import { formatAmount, formatDate } from "../../utils";
import { PaginationBar } from "../../components/PaginationBar";

export const Invoices = () => {
  const { queryParams, setQueryParams } = useInvoiceQueryParams();

  const { body, isError, isLoading } = useGetSellerInvoices(1, queryParams);
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());

  if (isError || isLoading || !body) {
    return <h1>...</h1>;
  }

  const { data: invoices, total, totalPages } = body;

  const visibleItemCount = invoices.length;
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
    if (selectedCount < visibleItemCount) {
      const allIds = new Set<number>();

      for (const invoice of invoices) {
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
            totalCount={total}
          />
        ) : (
          <FilterBar />
        )}
      </section>
      <section className={styles.listSection}>
        <LabelRow
          className={styles.labelRow}
          isSelected={selectedCount === visibleItemCount}
          handleSelectAll={handleSelectAll}
        >
          {LIST_PROPERTIES.map((prop) => (
            <SortButton key={prop} isExpanded={false}>
              {prop}
            </SortButton>
          ))}
        </LabelRow>
        <div className={styles.invoiceList}>
          {invoices.map((item) => (
            <InvoiceRow
              isSelectMode={isSelectMode}
              handleSelect={handleSelect}
              id={item.id}
              key={item.id}
              isSelected={selectedIds.has(item.id)}
              className={styles.invoiceRow}
              to={ROUTES.HOME}
            >
              <p>{item.invoiceSeries}</p>
              <p>{item.invoiceNumber}</p>
              <p>{item.customerName}</p>
              <p>{formatAmount(item.invoiceAmount)}</p>
              <p>{formatDate(item.issuedOn)}</p>
            </InvoiceRow>
          ))}
        </div>
      </section>
      <PaginationBar
        totalPages={totalPages}
        queryParams={queryParams}
        setQueryParams={setQueryParams}
      />
    </div>
  );
};
