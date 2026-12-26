import { Outlet } from "react-router";
import { Header, Sidebar } from "../../components";
import styles from "./AppLayoutShell.module.css";

export const AppLayoutShell = () => {
  return (
    <>
      <Header />
      <div className={styles.layout}>
        <Sidebar />
        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </>
  );
};
