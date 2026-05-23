import type { Metadata } from "next";
import { profile } from "@/data/profile";
import StatCard from "@/components/StatCard";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Running — Soumya Deb",
  description: "My running journey — stats, goals, and the joy of putting one foot in front of the other.",
  openGraph: {
    title: "Running — Soumya Deb",
    description: "My running journey — stats, goals, and the joy of putting one foot in front of the other.",
    url: "https://soumyadeb.in/running",
    siteName: "Soumya Deb",
    locale: "en_IN",
    type: "website",
  },
};

export default function Running() {
  const formatNumber = (num: number) => {
    return num.toLocaleString("en-US");
  };

  return (
    <article className={`${styles.container} page-enter`}>
      <header>
        <h1 className={styles.title}>running</h1>
        <p className={styles.subtitle}>i run to think.</p>
      </header>

      <section className={styles.grid} aria-label="Running statistics overview">
        <StatCard
          value={`${formatNumber(profile.running.totalKm)}`}
          label="km run"
        />
        <StatCard
          value={`${profile.running.totalRuns}`}
          label="runs"
        />
        <StatCard
          value={profile.running.avgPace}
          label="avg pace"
        />
        <StatCard
          value={`${profile.running.longestRun}`}
          label="longest km"
        />
      </section>

      <div className={styles.stravaLinkWrapper}>
        <a
          href={profile.social.strava}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.stravaLink}
        >
          follow me on strava <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}
