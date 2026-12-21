import styles from "./PaginationBar.module.css";
import type {
  NumberInputProps,
  PaginationBarProps,
} from "./PaginationBar.types";
import { LIMIT_OPTIONS } from "./PaginationBar.constants";
import { getPageNumbers } from "./getPageNumbers";
import { useState } from "react";
import { PaginationButton } from "../PaginationButton";
import { PARAM_RULES } from "../../constants";
import { useCustomContext } from "../../hooks";
import { QueryParamsContext } from "../../shells";

export const PaginationBar = ({ totalPages }: PaginationBarProps) => {
  const { queryParams, updateQueryParams } =
    useCustomContext(QueryParamsContext);

  const { PAGE, LIMIT } = PARAM_RULES;

  const currentPage = Number(queryParams[PAGE.NAME] ?? PAGE.VALUES.DEFAULT());
  const currentLimit = Number(
    queryParams[LIMIT.NAME] ?? LIMIT.VALUES.DEFAULT(),
  );
  const pageNumbers = getPageNumbers(currentPage, totalPages);

  return (
    <section className={styles.pagination}>
      <div className={styles.paginationLeft}>
        <NumberInput
          key={String(currentPage)}
          initialValue={currentPage}
          onBlur={(e) => updateQueryParams({ [PAGE.NAME]: e.target.value })}
          min={1}
          max={totalPages}
        />
      </div>
      <div className={styles.paginationMiddle}>
        <div className={styles.navButtonGroup}>
          <PaginationButton
            variant="double"
            direction="left"
            ariaLabel="Go to first page"
            onClick={() =>
              updateQueryParams({ [PAGE.NAME]: PAGE.VALUES.DEFAULT() })
            }
            disabled={currentPage === 1}
          />
          <PaginationButton
            direction="left"
            ariaLabel="Go to previous page"
            onClick={() =>
              updateQueryParams({ [PAGE.NAME]: String(currentPage - 1) })
            }
            disabled={currentPage === 1}
          />
        </div>
        <div className={styles.pageNumeration}>
          {pageNumbers?.map((item, i) => {
            return Number.isInteger(item) ? (
              <button
                key={item}
                onClick={() => updateQueryParams({ [PAGE.NAME]: String(item) })}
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
            onClick={() =>
              updateQueryParams({ [PAGE.NAME]: String(currentPage + 1) })
            }
            disabled={currentPage === totalPages}
          />
          <PaginationButton
            variant="double"
            direction="right"
            ariaLabel="Go to last page"
            onClick={() =>
              updateQueryParams({ [PAGE.NAME]: String(totalPages) })
            }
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
              updateQueryParams({
                [PAGE.NAME]: PAGE.VALUES.DEFAULT(),
                [LIMIT.NAME]: e.target.value,
              })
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

function NumberInput({ initialValue, onBlur, min, max }: NumberInputProps) {
  const [pageInput, setPageInput] = useState(initialValue);

  return (
    <label>
      Showing page
      <input
        className={styles.pageNumberInput}
        type="number"
        value={pageInput}
        onChange={(e) => {
          const value = Number(e.target.value);
          if (value > 0 && value <= max) {
            setPageInput(value);
          }
        }}
        onBlur={onBlur}
        min={min}
        max={max}
      />
      of {max}
    </label>
  );
}
