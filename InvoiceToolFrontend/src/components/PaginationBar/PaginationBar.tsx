import styles from "./PaginationBar.module.css";
import ChevronLeft from "@mui/icons-material/ChevronLeft";
import ChevronRight from "@mui/icons-material/ChevronRight";
import DoubleChevron from "@mui/icons-material/DoubleArrow";
import type { PaginationBarProps } from "./PaginationBar.types";
import { LIMIT_OPTIONS } from "./PaginationBar.constants";
import { getPageNumbers } from "./getPageNumbers";
import { useEffect, useState } from "react";

export const PaginationBar = ({
  totalPages,
  queryParams,
  setQueryParams,
}: PaginationBarProps) => {
  const currentPage = queryParams.page;
  const currentLimit = queryParams.limit;
  const pageNumbers = getPageNumbers(Number(currentPage), totalPages);

  const [pageInput, setPageInput] = useState(currentPage);

  useEffect(() => {
    setPageInput(currentPage);
  }, [currentPage]);

  const updatePagination = (page: string, limit = currentLimit) => {
    setQueryParams((prev) => {
      const updatedParams = new URLSearchParams(prev);

      updatedParams.set("page", page);
      updatedParams.set("limit", limit);

      return updatedParams;
    });
  };

  return (
    <section className={styles.pagination}>
      <div className={styles.paginationLeft}>
        <label>
          Showing page
          <input
            className={styles.pageNumberInput}
            type="number"
            value={pageInput}
            onChange={(e) => {
              const numericValue = Number(e.target.value);
              if (numericValue > 0 && numericValue <= totalPages) {
                setPageInput(e.target.value);
              }
            }}
            onBlur={(e) => updatePagination(e.target.value)}
            min={1}
            max={totalPages}
          />
          of {totalPages}
        </label>
      </div>
      <div className={styles.paginationMiddle}>
        <div className={styles.navButtonGroup}>
          <button
            aria-label="Go to first page"
            onClick={() => updatePagination("1")}
            disabled={currentPage === "1"}
          >
            <DoubleChevron className={styles.doubleChevronLeft} />
          </button>
          <button>
            <ChevronLeft />
          </button>
        </div>
        <div className={styles.pageNumeration}>
          {pageNumbers?.map((item, i) => {
            const stringItem = item.toString();

            return Number.isInteger(item) ? (
              <button
                key={item}
                onClick={() => updatePagination(stringItem)}
                className={`${styles.pageNumber} ${stringItem === currentPage ? styles.currentPage : ""}`}
                aria-label={`Go to page number ${item}`}
              >
                {item}
              </button>
            ) : (
              <span key={`${item}-${i}`}>{item}</span>
            );
          })}
        </div>
        <div className={styles.navButtonGroup}>
          <button>
            <ChevronRight />
          </button>
          <button>
            <DoubleChevron />
          </button>
        </div>
      </div>
      <div className={styles.paginationRight}>
        <label>
          Rows per page
          <select
            value={currentLimit}
            onChange={(e) => updatePagination("1", e.target.value)}
          >
            {LIMIT_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>
    </section>
  );
};
