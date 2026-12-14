import styles from "./PaginationBar.module.css";
import ChevronLeft from "@mui/icons-material/ChevronLeft";
import ChevronRight from "@mui/icons-material/ChevronRight";
import DoubleChevron from "@mui/icons-material/DoubleArrow";
import type { PaginationBarProps } from "./PaginationBar.types";
import { LIMIT_OPTIONS } from "./PaginationBar.constants";
import { getPageNumbers } from "./getPageNumber";
import { useQueryParams } from "../../hooks";
import { useEffect, useState } from "react";

export const PaginationBar = ({ totalPages }: PaginationBarProps) => {
  const { params, setSearchParams } = useQueryParams();
  const currentPage = params.page;
  const currentLimit = params.limit;

  const [pageInput, setPageInput] = useState(currentPage);

  useEffect(() => {
    setPageInput(currentPage);
  }, [currentPage]);

  const pageNumbers = getPageNumbers(currentPage, totalPages);

  const updatePagination = (page: number, limit = currentLimit) => {
    setSearchParams((prev) => ({ ...prev, page, limit }));
  };

  return (
    <section className={styles.pagination}>
      <div className={styles.paginationLeft}>
        <label>
          Showing page
          <input
            key={currentPage}
            className={styles.pageNumberInput}
            type="number"
            value={pageInput}
            onChange={(e) => {
              const value = Number(e.target.value);
              if (value > 0 && value <= totalPages) {
                setPageInput(value);
              }
            }}
            onBlur={(e) => updatePagination(Number(e.target.value))}
            min={1}
            max={totalPages}
          />
          of {totalPages}
        </label>
      </div>
      <div className={styles.paginationMiddle}>
        <div className={styles.navButtonGroup}>
          <button>
            <DoubleChevron className={styles.doubleChevronLeft} />
          </button>
          <button>
            <ChevronLeft />
          </button>
        </div>
        <div className={styles.pageNumeration}>
          {pageNumbers?.map((item, i) => {
            return Number.isInteger(item) ? (
              <button
                key={item}
                onClick={() => updatePagination(Number(item))}
                className={`${styles.pageNumber} ${item === currentPage ? styles.currentPage : ""}`}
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
            onChange={(e) => updatePagination(1, Number(e.target.value))}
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
