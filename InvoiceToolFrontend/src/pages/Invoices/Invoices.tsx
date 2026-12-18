import styles from "./Invoices.module.css";
import { ROUTES } from "../../constants";
import { createContext, useState } from "react";
import { LIST_PROPERTIES } from "./Invoices.constants";
import { useGetSellerInvoices, useInvoiceQueryParams } from "../../hooks";
import {
  formatAmount,
  formatDate,
  selectAllPageItems,
  selectPageItem,
  unselectAllItems,
} from "../../utils";
import {
  FilterBar,
  FilterModal,
  InvoiceRow,
  LabelRow,
  PaginationBar,
  SelectBar,
  SortButton,
} from "../../components";
import type { QueryParamContextProps } from "../../types";

export const QueryParamContext = createContext<QueryParamContextProps | null>(
  null,
);

export const Invoices = () => {
  const { queryParams, setQueryParams } = useInvoiceQueryParams();
  const { data, isError, isLoading } = useGetSellerInvoices(1, queryParams);

  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [isModalOpen, setIsModalOpen] = useState(false);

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

  const cancelSelect = () => unselectAllItems(setSelectedIds);

  const handleSelect = (id: number) =>
    selectPageItem(selectedIds, setSelectedIds, id);

  const handleSelectAll = () =>
    selectAllPageItems(
      invoices,
      setSelectedIds,
      pageItemCount,
      selectedPageItemCount,
    );

  const toggleModal = () => {
    setIsModalOpen((prev) => !prev);
  };

  return (
    <QueryParamContext.Provider value={{ queryParams, setQueryParams }}>
      <div className={styles.page}>
        <FilterModal
          isModalOpen={isModalOpen}
          setIsModalOpen={setIsModalOpen}
        />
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
            <FilterBar toggleModal={toggleModal} />
          )}
        </section>
        <section className={styles.listSection}>
          <LabelRow
            className={styles.labelRow}
            isSelected={selectedPageItemCount === pageItemCount}
            handleSelectAll={handleSelectAll}
          >
            {LIST_PROPERTIES.map((prop) => (
              <SortButton key={prop} prop={prop} />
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
                <p>
                  {formatAmount({
                    amount: item.invoiceAmount,
                    includeDecimals: true,
                    includeSymbol: true,
                  })}
                </p>
                <p>{formatDate(item.issuedOn)}</p>
              </InvoiceRow>
            ))}
          </div>
        </section>
        <PaginationBar totalPages={totalPages} />
      </div>
    </QueryParamContext.Provider>
  );
};
