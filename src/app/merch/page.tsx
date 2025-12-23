import Link from "next/link";
import styles from "../section.module.css";

export default function Merch() {
    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <Link href="/" className={styles.backLink}>
                    <svg viewBox="0 0 24 24" className={styles.backIcon} aria-hidden="true">
                        <path d="M15 18l-6-6 6-6" />
                    </svg>
                    Back
                </Link>
                <h1 className={styles.title}>Merch</h1>
            </header>

            <div className={styles.content}>
                <p className={styles.description}>
                    Physical goods that carry the strategy forward and move money through dignity.
                </p>

                <a
                    href="#"
                    className={styles.primaryAction}
                >
                    Visit the store
                </a>
            </div>
        </div>
    );
}
