import { dashboardTitle } from "../../config/env.js";
import styles from "./HomePage.module.css";

export default function HomePage() {
  return (
    <main className={styles.page}>
      <h1 className={styles.title}>{dashboardTitle()}</h1>
    </main>
  );
}
