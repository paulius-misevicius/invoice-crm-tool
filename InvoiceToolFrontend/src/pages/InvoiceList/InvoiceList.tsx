import styles from "./InvoiceList.module.css";
import { ROUTES } from "../../constants";
import { useState } from "react";
import { LIST_PROPERTIES } from "./InvoiceList.constants";
import {
  useCustomContext,
  useDownloadInvoiceArchive,
  useGetSellerInvoices,
} from "../../hooks";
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
  SnackbarContext,
  SortButton,
} from "../../components";
import { QueryParamsContext, SellerInfoContext } from "../../shells";
import { Link } from "react-router";

export const InvoiceList = () => {
  const seller = useCustomContext(SellerInfoContext);
  const addSnackbar = useCustomContext(SnackbarContext);
  const { queryParams } = useCustomContext(QueryParamsContext);
  const { data, isError, isPending } = useGetSellerInvoices(
    seller.id,
    queryParams,
  );
  const archiveDownloadMutation = useDownloadInvoiceArchive();

  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (isError || isPending || !data) {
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

  const downloadInvoices = () => {
    if (totalSelectedCount < 1 || archiveDownloadMutation.isPending) return;

    archiveDownloadMutation.mutate([...selectedIds], {
      onError: (error) =>
        addSnackbar({
          message: `Download failed. ${error.message}`,
          type: "error",
        }),
    });
  };

  return (
    <>
      <FilterModal
        key={String(isModalOpen)}
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
      />
      <header className={styles.headerSection}>
        <h1>All invoices</h1>
        <Link
          className={styles.createButton}
          to={ROUTES.NEW_INVOICE.LINK({ sellerId: seller.id })}
        >
          Create new
        </Link>
      </header>
      <section className={styles.filterSection}>
        {isSelectMode ? (
          <SelectBar
            handleDownload={downloadInvoices}
            isDownloadPending={archiveDownloadMutation.isPending}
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
              to={ROUTES.INVOICE.LINK({
                sellerId: seller.id,
                invoiceId: item.id,
              })}
            >
              <p>{item.seriesName}</p>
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
    </>
  );
};
