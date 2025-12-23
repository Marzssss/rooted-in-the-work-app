import Link from "next/link";
import styles from "../section.module.css";

export default function RestorativeLibrary() {
    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <Link href="/" className={styles.backLink}>
                    <svg viewBox="0 0 24 24" className={styles.backIcon} aria-hidden="true">
                        <path d="M15 18l-6-6 6-6" />
                    </svg>
                    Back
                </Link>
                <h1 className={styles.title}>Restorative Library</h1>
            </header>

            <div className={styles.content}>
                <p className={styles.description}>
                    A collection of resources exploring restorative justice, restorative
                    practices, and restorative living.
                </p>

                <a
                    href="https://substack.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.primaryAction}
                >
                    View the library
                </a>
            </div>
        </div>
    );
}
