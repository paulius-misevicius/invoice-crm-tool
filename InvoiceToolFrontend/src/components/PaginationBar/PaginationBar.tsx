import styles from "./PaginationBar.module.css";
import type { PaginationBarProps } from "./PaginationBar.types";
import { LIMIT_OPTIONS } from "./PaginationBar.constants";
import { getPageNumbers } from "./getPageNumbers";
import { useEffect, useState } from "react";
import { PaginationButton } from "../PaginationButton";
import { PARAM_RULES } from "../../constants";
import { addQueryParams } from "../../utils";
import type { ParamName } from "../../types";
import { useCustomContext } from "../../hooks";
import { QueryParamContext } from "../../pages";

export const PaginationBar = ({ totalPages }: PaginationBarProps) => {
  const { queryParams, setQueryParams } = useCustomContext(QueryParamContext);

  const { PAGE, LIMIT } = PARAM_RULES;

  const currentPage = Number(queryParams[PAGE.NAME]);
  const currentLimit = Number(queryParams[LIMIT.NAME]);
  const pageNumbers = getPageNumbers(currentPage, totalPages);

  const [pageInput, setPageInput] = useState(currentPage);

  useEffect(() => {
    setPageInput(currentPage);
  }, [currentPage]);

  const updatePagination = (params: [ParamName, number | string][]) =>
    addQueryParams(params, setQueryParams);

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
              const value = Number(e.target.value);
              if (value > 0 && value <= totalPages) {
                setPageInput(value);
              }
            }}
            onBlur={(e) => updatePagination([[PAGE.NAME, e.target.value]])}
            min={1}
            max={totalPages}
          />
          of {totalPages}
        </label>
      </div>
      <div className={styles.paginationMiddle}>
        <div className={styles.navButtonGroup}>
          <PaginationButton
            variant="double"
            direction="left"
            ariaLabel="Go to first page"
            onClick={() => updatePagination([[PAGE.NAME, 1]])}
            disabled={currentPage === 1}
          />
          <PaginationButton
            direction="left"
            ariaLabel="Go to previous page"
            onClick={() => updatePagination([[PAGE.NAME, currentPage - 1]])}
            disabled={currentPage === 1}
          />
        </div>
        <div className={styles.pageNumeration}>
          {pageNumbers?.map((item, i) => {
            return Number.isInteger(item) ? (
              <button
                key={item}
                onClick={() => updatePagination([[PAGE.NAME, item]])}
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
          <PaginationButton
            direction="right"
            ariaLabel="Go to next page"
            onClick={() => updatePagination([[PAGE.NAME, currentPage + 1]])}
            disabled={currentPage === totalPages}
          />
          <PaginationButton
            variant="double"
            direction="right"
            ariaLabel="Go to last page"
            onClick={() => updatePagination([[PAGE.NAME, totalPages]])}
            disabled={currentPage === totalPages}
          />
        </div>
      </div>
      <div className={styles.paginationRight}>
        <label>
          Rows per page
          <select
            value={currentLimit}
            onChange={(e) =>
              updatePagination([
                [PAGE.NAME, 1],
                [LIMIT.NAME, e.target.value],
              ])
            }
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
