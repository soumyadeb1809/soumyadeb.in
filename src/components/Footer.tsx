import styles from "./Footer.module.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className="container">
        <p className={styles.text}>&copy; {currentYear} soumya deb</p>
      </div>
    </footer>
  );
}
