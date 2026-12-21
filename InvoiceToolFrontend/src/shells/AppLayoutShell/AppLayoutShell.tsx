import { Outlet } from "react-router";
import { Sidebar } from "../../components";
import styles from "./AppLayoutShell.module.css";

export const AppLayoutShell = () => {
  return (
    <div className={styles.layout}>
      <Sidebar />
      <main className={styles.content}>
        <Outlet />
      </main>
    </div>
  );
};
