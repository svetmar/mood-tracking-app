import { Outlet } from "react-router-dom";
import { Logo } from "../../components";
import styles from "./AuthLayout.module.css";

export function AuthLayout() {
  return (
    <div className={styles.authLayout}>
      <Logo />
      <Outlet />
    </div>
  );
}
