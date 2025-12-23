'use client';

import { useState } from 'react';
import Link from "next/link";
import styles from "../section.module.css";

export default function BehindBars() {
    const [password, setPassword] = useState('');
    const [isAuthorized, setIsAuthorized] = useState(false);

    // For Phase 2, we use a simple hardcoded 'password' as requested (not for production auth yet)
    const handleVerify = (e: React.FormEvent) => {
        e.preventDefault();
        if (password === 'freedom') {
            setIsAuthorized(true);
        }
    };

    return (
        <div className={styles.page}>
            <header className={styles.header}>
                <Link href="/" className={styles.backLink}>
                    <svg viewBox="0 0 24 24" className={styles.backIcon} aria-hidden="true">
                        <path d="M15 18l-6-6 6-6" />
                    </svg>
                    Back
                </Link>
                <h1 className={styles.title}>Behind Bars</h1>
            </header>

            <div className={styles.content}>
                {!isAuthorized ? (
                    <div className={styles.passwordGate}>
                        <p className={styles.description}>
                            This space requires quiet entry for those who are part of the work.
                        </p>
                        <form onSubmit={handleVerify} className={styles.journalForm}>
                            <input
                                type="password"
                                className={styles.input}
                                placeholder="Entry phrase"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            <button type="submit" className={styles.primaryAction}>
                                Enter
                            </button>
                        </form>
                    </div>
                ) : (
                    <div className={styles.authorizedContent}>
                        <p className={styles.description}>
                            Private resources, voice notes, and strategy for those on the inside.
                        </p>
                        {/* Phase 3 will populate this with Supabase content */}
                    </div>
                )}
            </div>
        </div>
    );
}
