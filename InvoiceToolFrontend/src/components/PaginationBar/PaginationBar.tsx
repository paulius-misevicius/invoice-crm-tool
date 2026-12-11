import styles from "./PaginationBar.module.css";
import ChevronLeft from "@mui/icons-material/ChevronLeft";
import ChevronRight from "@mui/icons-material/ChevronRight";
import DoubleChevron from "@mui/icons-material/DoubleArrow";

export const PaginationBar = () => {
  return (
    <section className={styles.pagination}>
      <div className={styles.paginationLeft}>
        <p>
          Showing page
          <input
            className={styles.pageNumberInput}
            type="number"
            defaultValue={1}
          />
          of 10
        </p>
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
        <p>1 2 3 ... 8 9 10</p>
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
        <p>Rows per page</p>
        <select>
          <option>10</option>
          <option>25</option>
          <option>50</option>
          <option>100</option>
        </select>
      </div>
    </section>
  );
};
