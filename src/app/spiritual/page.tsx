import Link from "next/link";
import styles from "../section.module.css";

export default function SpiritualSolutions() {
    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <Link href="/" className={styles.backLink}>
                    <svg viewBox="0 0 24 24" className={styles.backIcon} aria-hidden="true">
                        <path d="M15 18l-6-6 6-6" />
                    </svg>
                    Back
                </Link>
                <h1 className={styles.title}>Spiritual Solutions</h1>
            </header>

            <div className={styles.content}>
                <p className={styles.description}>
                    Grounding pathways for the liminal moments through tarot and restorative philosophy.
                </p>

                <a
                    href="#"
                    className={styles.primaryAction}
                >
                    Book a session
                </a>
            </div>
        </div>
    );
}
