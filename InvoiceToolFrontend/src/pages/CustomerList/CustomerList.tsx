import { Link } from "react-router";
import { ROUTES } from "../../constants";
import styles from "./CustomerList.module.css";
import { useCustomContext, useGetSellerCustomers } from "../../hooks";
import { SellerInfoContext } from "../../shells";
import { List, ListRow } from "../../components";
import { LIST_PROPERTIES } from "./CustomerList.constants";
import { formatDate } from "date-fns";
import { useState } from "react";
import {
  selectAllPageItems,
  selectPageItem,
  unselectAllItems,
} from "../../utils";

export const CustomerList = () => {
  const seller = useCustomContext(SellerInfoContext);
  const {
    data: customers,
    isPending,
    isError,
  } = useGetSellerCustomers(seller.id);

  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());

  if (isError || isPending || !customers) {
    return <h1>...</h1>;
  }

  const pageItemCount = customers.length;
  const selectedPageItemCount = customers.reduce((count, invoice) => {
    if (selectedIds.has(invoice.id)) return count + 1;
    return count;
  }, 0);
  const totalSelectedCount = selectedIds.size;
  const isSelectMode = totalSelectedCount > 0;
  const rowStyle = {
    gridTemplateColumns:
      "minmax(0, 0.75fr) minmax(0, 1fr) minmax(0, 0.5fr) var(--side-width)",
  };

  const cancelSelect = () => unselectAllItems(setSelectedIds);

  const handleSelect = (id: number) =>
    selectPageItem(selectedIds, setSelectedIds, id);

  const handleSelectAll = () =>
    selectAllPageItems(
      customers,
      setSelectedIds,
      pageItemCount,
      selectedPageItemCount,
    );

  return (
    <>
      <header className={styles.headerSection}>
        <h1>All customers</h1>
        <Link
          className={styles.createButton}
          to={ROUTES.HOME.LINK({ sellerId: seller.id })}
        >
          Create new
        </Link>
      </header>
      <List
        labels={LIST_PROPERTIES}
        style={rowStyle}
        isSelected={selectedPageItemCount === pageItemCount}
        handleSelectAll={handleSelectAll}
      >
        {customers.map((c) => (
          <ListRow
            style={rowStyle}
            isSelectMode={isSelectMode}
            handleSelect={handleSelect}
            id={c.id}
            key={c.id}
            isSelected={selectedIds.has(c.id)}
            to={ROUTES.CUSTOMER.LINK({
              sellerId: seller.id,
              customerId: c.id,
            })}
          >
            <p>{c.name}</p>
            <p>{c.address}</p>
            <p>{formatDate(c.createdOn, "yyyy-MM-dd")}</p>
          </ListRow>
        ))}
      </List>
    </>
  );
};
