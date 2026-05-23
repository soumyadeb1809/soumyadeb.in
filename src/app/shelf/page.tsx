import type { Metadata } from "next";
import { getShelfEntries, getGroupedShelfEntries } from "@/lib/shelf";
import ShelfEntry from "@/components/ShelfEntry";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Shelf — Soumya Deb",
  description: "Articles, videos, books, and podcasts that I found interesting.",
  openGraph: {
    title: "Shelf — Soumya Deb",
    description: "Articles, videos, books, and podcasts that I found interesting.",
    url: "https://soumyadeb.in/shelf",
    siteName: "Soumya Deb",
    locale: "en_IN",
    type: "website",
  },
};

export default function Shelf() {
  const entries = getShelfEntries();
  const groupedEntries = getGroupedShelfEntries(entries);
  
  // Sort years in descending order
  const sortedYears = Object.keys(groupedEntries).sort((a, b) => b.localeCompare(a));

  return (
    <article className={`${styles.container} page-enter`}>
      <header>
        <h1 className={styles.title}>shelf</h1>
        <p className={styles.subtitle}>things i found interesting.</p>
      </header>

      {entries.length === 0 ? (
        <p className={styles.noEntries}>No entries found in shelf.</p>
      ) : (
        sortedYears.map((year) => (
          <section key={year} className={styles.yearSection} aria-labelledby={`year-${year}`}>
            <h2 id={`year-${year}`} className={styles.yearHeading}>
              {year}
            </h2>
            <div className={styles.entriesGrid}>
              {groupedEntries[year].map((entry) => (
                <ShelfEntry key={entry.slug} entry={entry} />
              ))}
            </div>
          </section>
        ))
      )}
    </article>
  );
}
