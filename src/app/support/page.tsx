'use client';

import Link from "next/link";
import styles from "../section.module.css";

export default function Support() {
    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <Link href="/" className={styles.backLink}>
                    <svg viewBox="0 0 24 24" className={styles.backIcon} aria-hidden="true">
                        <path d="M15 18l-6-6 6-6" />
                    </svg>
                    Back
                </Link>
                <h1 className={styles.title}>Support</h1>
            </header>

            <div className={styles.content}>
                <p className={styles.description}>
                    Ways to offer material support for this work through transparent and direct means.
                </p>

                <Link
                    href="/support"
                    className={styles.primaryAction}
                    onClick={(e) => {
                        // Placeholder for in-app payment info display if needed
                    }}
                >
                    Donate
                </Link>
            </div>
        </div>
    );
}
