import styles from "./page.module.css";

export default function HomePage() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1 className={styles.title}>Next.js Frontend Starter</h1>
        <p className={styles.subtitle}>
          App Router + TypeScript + minimal CSS. Start building your UI in{" "}
          <code className={styles.code}>src/app</code>.
        </p>

        <section className={styles.card}>
          <h2>Commands</h2>
          <ul>
            <li>
              <code>npm run dev</code> — start local dev server
            </li>
            <li>
              <code>npm run build</code> — production build
            </li>
            <li>
              <code>npm start</code> — run production server
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}
