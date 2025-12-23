'use client';

import { useState, useEffect } from 'react';
import styles from './Orientation.module.css';

interface OrientationProps {
    onComplete: () => void;
}

export default function Orientation({ onComplete }: OrientationProps) {
    const [step, setStep] = useState<'question' | 'transition'>('question');
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Small delay to ensure smooth entry
        const timer = setTimeout(() => setIsVisible(true), 100);
        return () => clearTimeout(timer);
    }, [setIsVisible]);

    const handleSelect = () => {
        setStep('transition');
        setTimeout(() => {
            onComplete();
        }, 2500); // Allow time for the transitional line to be read
    };

    if (!isVisible) return null;

    return (
        <div className={styles.overlay} aria-live="polite">
            <div className={`${styles.content} ${step === 'transition' ? styles.fadeOut : ''}`}>
                {step === 'question' ? (
                    <>
                        <h1 className={styles.question}>Are you free?</h1>
                        <nav className={styles.options} aria-label="Orientation choices">
                            <button onClick={handleSelect} className={styles.option}>
                                Yes, I am.
                            </button>
                            <button onClick={handleSelect} className={styles.option}>
                                I’m not sure.
                            </button>
                            <button onClick={handleSelect} className={styles.option}>
                                I want to be.
                            </button>
                        </nav>
                        <button
                            onClick={onComplete}
                            className={styles.skip}
                            aria-label="Skip orientation"
                        >
                            Enter
                        </button>
                    </>
                ) : (
                    <p className={styles.transitionalLine}>
                        This space exists for reflection, restoration, and dignity.
                    </p>
                )}
            </div>
        </div>
    );
}
