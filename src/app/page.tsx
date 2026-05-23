import type { Metadata } from "next";
import { profile } from "@/data/profile";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Soumya Deb — Engineer, Runner, Builder",
  description: "Personal website of Soumya Deb. Tech Lead at Google, building things for India-scale.",
  openGraph: {
    title: "Soumya Deb — Engineer, Runner, Builder",
    description: "Personal website of Soumya Deb. Tech Lead at Google, building things for India-scale.",
    url: "https://soumyadeb.in",
    siteName: "Soumya Deb",
    locale: "en_IN",
    type: "website",
  },
};

export default function Home() {
  return (
    <article className="page-enter">
      {/* Hero Section */}
      <section className={styles.hero}>
        <h1 className={styles.name}>{profile.name}</h1>
        <p className={styles.tagline}>{profile.tagline}</p>
      </section>

      <hr />

      {/* Now Section */}
      <section aria-labelledby="section-now">
        <h2 id="section-now" className={styles.sectionTitle}>now</h2>
        <ul className={styles.nowList}>
          {profile.now.map((item, index) => (
            <li key={index} className={styles.nowItem}>
              <span className={styles.nowBullet} aria-hidden="true">—</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <hr />

      {/* Connect Section */}
      <section aria-labelledby="section-connect">
        <h2 id="section-connect" className={styles.sectionTitle}>connect</h2>
        <div className={styles.connectLinks}>
          <a
            href={profile.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.connectLink}
          >
            github <span aria-hidden="true">↗</span>
          </a>
          <span className={styles.connectSeparator} aria-hidden="true">&middot;</span>
          
          <a
            href={profile.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.connectLink}
          >
            linkedin <span aria-hidden="true">↗</span>
          </a>
          <span className={styles.connectSeparator} aria-hidden="true">&middot;</span>
          
          <a
            href={profile.social.strava}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.connectLink}
          >
            strava <span aria-hidden="true">↗</span>
          </a>
          <span className={styles.connectSeparator} aria-hidden="true">&middot;</span>
          
          <a
            href={profile.social.email}
            className={styles.connectLink}
          >
            email <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </article>
  );
}
