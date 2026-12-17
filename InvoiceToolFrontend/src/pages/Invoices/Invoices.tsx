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

  const { data, isError, isLoading } = useGetSellerInvoices(1, queryParams);
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());

  if (isError || isLoading || !data) {
    return <h1>...</h1>;
  }

  const { data: invoices, total, totalPages } = data;

  const pageItemCount = invoices.length;
  const selectedPageItemCount = invoices.reduce((count, invoice) => {
    if (selectedIds.has(invoice.id)) return count + 1;
    return count;
  }, 0);
  const totalSelectedCount = selectedIds.size;
  const isSelectMode = totalSelectedCount > 0;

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
    if (selectedPageItemCount < pageItemCount) {
      setSelectedIds((prev) => {
        const allIds = new Set(prev);

        for (const invoice of invoices) {
          allIds.add(invoice.id);
        }

        return allIds;
      });
    } else {
      setSelectedIds((prev) => {
        const allIds = new Set(prev);

        for (const invoice of invoices) {
          allIds.delete(invoice.id);
        }

        return allIds;
      });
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
            selectedCount={totalSelectedCount}
            totalCount={total}
          />
        ) : (
          <FilterBar
            queryParams={queryParams}
            setQueryParams={setQueryParams}
          />
        )}
      </section>
      <section className={styles.listSection}>
        <LabelRow
          className={styles.labelRow}
          isSelected={selectedPageItemCount === pageItemCount}
          handleSelectAll={handleSelectAll}
        >
          {LIST_PROPERTIES.map((prop) => (
            <SortButton
              key={prop}
              prop={prop}
              isActive={prop.toLowerCase() === queryParams.sortBy}
              sortOrder={queryParams.sortOrder}
              setQueryParams={setQueryParams}
            />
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
