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
  List,
  ListRow,
  PaginationBar,
  SelectBar,
  SnackbarContext,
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
  const rowStyle = {
    gridTemplateColumns:
      "minmax(0, 0.4fr) minmax(0, 0.4fr) minmax(0, 1fr) minmax(0, 0.6fr) minmax(0, 0.4fr) var(--side-width)",
  };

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
      <List
        labels={LIST_PROPERTIES}
        style={rowStyle}
        isSelected={selectedPageItemCount === pageItemCount}
        handleSelectAll={handleSelectAll}
      >
        {invoices.map((i) => (
          <ListRow
            style={rowStyle}
            isSelectMode={isSelectMode}
            handleSelect={handleSelect}
            id={i.id}
            key={i.id}
            isSelected={selectedIds.has(i.id)}
            to={ROUTES.INVOICE.LINK({
              sellerId: seller.id,
              invoiceId: i.id,
            })}
          >
            <p>{i.seriesName}</p>
            <p>{i.invoiceNumber}</p>
            <p>{i.customerName}</p>
            <p>
              {formatAmount({
                amount: i.invoiceAmount,
                includeDecimals: true,
                includeSymbol: true,
              })}
            </p>
            <p>{formatDate(i.issuedOn)}</p>
          </ListRow>
        ))}
      </List>
      <PaginationBar totalPages={totalPages} />
    </>
  );
};
