'use client';

import { useState } from 'react';
import Link from "next/link";
import styles from "../section.module.css";
import Drawer from "@/components/Drawer/Drawer";

export default function TheDarkSide() {
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <Link href="/" className={styles.backLink}>
                    <svg viewBox="0 0 24 24" className={styles.backIcon} aria-hidden="true">
                        <path d="M15 18l-6-6 6-6" />
                    </svg>
                    Back
                </Link>
                <h1 className={styles.title}>The Dark Side</h1>
            </header>

            <div className={styles.content}>
                <p className={styles.description}>
                    A restorative journal. A private space to leave what you do not want to carry alone.
                </p>

                <button
                    className={styles.primaryAction}
                    onClick={() => setIsDrawerOpen(true)}
                >
                    Begin a reflection
                </button>
            </div>

            <Drawer
                isOpen={isDrawerOpen}
                onClose={() => setIsDrawerOpen(false)}
                title="Restorative Journal"
            >
                <div className={styles.journalForm}>
                    <p className={styles.formContext}>
                        Your entry is private and anonymous. It will not be shared publicly.
                    </p>
                    <textarea
                        className={styles.textarea}
                        placeholder="What’s on your mind?"
                        rows={8}
                    />
                    <button
                        className={styles.submitButton}
                        onClick={() => setIsDrawerOpen(false)}
                    >
                        Leave it here
                    </button>
                    <p className={styles.consentNotice}>
                        Submissions may be used anonymously in future restorative or creative projects.
                    </p>
                </div>
            </Drawer>
        </div>
    );
}
