import type { ShelfEntry as ShelfEntryType } from "@/lib/shelf";
import styles from "./ShelfEntry.module.css";

interface ShelfEntryProps {
  entry: ShelfEntryType;
}

export default function ShelfEntry({ entry }: ShelfEntryProps) {
  const formatDate = (dateStr: string) => {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    const month = d.toLocaleDateString("en-US", { month: "short" }).toLowerCase();
    const year = d.getFullYear();
    return `${month} ${year}`;
  };

  return (
    <a
      href={entry.url}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.card}
      aria-label={`Open recommended ${entry.type}: ${entry.title}`}
    >
      <div className={styles.topRow}>
        <span className={styles.badge}>{entry.type}</span>
        <span className={styles.arrow} aria-hidden="true">↗</span>
      </div>
      
      <h3 className={styles.title}>{entry.title}</h3>
      
      {entry.note && <p className={styles.note}>{entry.note}</p>}
      
      <div className={styles.footer}>
        <time className={styles.date} dateTime={entry.date}>
          {formatDate(entry.date)}
        </time>
      </div>
    </a>
  );
}
