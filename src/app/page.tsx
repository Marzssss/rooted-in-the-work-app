'use client';

import { useState, useEffect } from 'react';
import Link from "next/link";
import styles from "./page.module.css";
import Orientation from "@/components/Orientation/Orientation";

const sections = [
  {
    href: "/library",
    label: "Restorative Library",
    intent: "A place to learn restorative ways of living.",
    icon: (
      <svg viewBox="0 0 24 24" className={styles.navIcon} aria-hidden="true">
        <path d="M4 19V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14" />
        <path d="M4 19h16" />
        <path d="M12 3v16" />
      </svg>
    ),
  },
  {
    href: "/spiritual",
    label: "Spiritual Solutions",
    intent: "Grounding pathways for the liminal moments.",
    icon: (
      <svg viewBox="0 0 24 24" className={styles.navIcon} aria-hidden="true">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3v6" />
        <path d="M12 15v6" />
      </svg>
    ),
  },
  {
    href: "/events",
    label: "Events",
    intent: "Gatherings where the work becomes collective.",
    icon: (
      <svg viewBox="0 0 24 24" className={styles.navIcon} aria-hidden="true">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M3 10h18" />
        <path d="M8 2v4" />
        <path d="M16 2v4" />
      </svg>
    ),
  },
  {
    href: "/merch",
    label: "Merch",
    intent: "Physical goods that carry the strategy forward.",
    icon: (
      <svg viewBox="0 0 24 24" className={styles.navIcon} aria-hidden="true">
        <rect x="3" y="8" width="18" height="13" rx="2" />
        <path d="M8 8V6a4 4 0 0 1 8 0v2" />
      </svg>
    ),
  },
  {
    href: "/behind-bars",
    label: "Behind Bars",
    intent: "Private reflections and resources for the inside.",
    icon: (
      <svg viewBox="0 0 24 24" className={styles.navIcon} aria-hidden="true">
        <path d="M4 4v16" />
        <path d="M4 12h16" />
        <path d="M20 4v16" />
      </svg>
    ),
  },
  {
    href: "/support",
    label: "Support",
    intent: "Material alignment with the decarceration strategy.",
    icon: (
      <svg viewBox="0 0 24 24" className={styles.navIcon} aria-hidden="true">
        <path d="M12 21c-4-3-8-6-8-11a8 8 0 0 1 16 0c0 5-4 8-8 11z" />
      </svg>
    ),
  },
  {
    href: "/dark-side",
    label: "The Dark Side",
    intent: "Leave what you do not want to carry alone.",
    icon: (
      <svg viewBox="0 0 24 24" className={styles.navIcon} aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3a9 9 0 0 0 0 18" />
      </svg>
    ),
  },
];

export default function Home() {
  const [showOrientation, setShowOrientation] = useState<boolean | null>(null);

  useEffect(() => {
    const hasSeenOrientation = sessionStorage.getItem('hasSeenOrientation');
    if (hasSeenOrientation) {
      setShowOrientation(false);
    } else {
      setShowOrientation(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleOrientationComplete = () => {
    sessionStorage.setItem('hasSeenOrientation', 'true');
    setShowOrientation(false);
  };

  if (showOrientation === null) return null;

  return (
    <>
      {showOrientation && <Orientation onComplete={handleOrientationComplete} />}

      <main className={`${styles.container} ${!showOrientation ? styles.fadeIn : ''}`}>
        <header className={styles.header}>
          <h1 className={styles.title}>Rooted in the Work</h1>
        </header>

        <nav className={styles.nav} aria-label="Main navigation">
          {sections.map((section) => (
            <Link
              key={section.href}
              href={section.href}
              className={styles.navItem}
            >
              <div className={styles.navIconWrapper}>
                {section.icon}
              </div>
              <div className={styles.navText}>
                <span className={styles.navLabel}>{section.label}</span>
                <span className={styles.navIntent}>{section.intent}</span>
              </div>
            </Link>
          ))}
        </nav>

        <footer className={styles.footer}>
          <p className={styles.ethos}>
            Rooted in the Work is a decarceration strategy. This work moves money
            through dignity, so can you.
          </p>
        </footer>
      </main>
    </>
  );
}
