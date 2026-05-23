"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import ThemeToggle from "./ThemeToggle";
import styles from "./Nav.module.css";

const navLinks = [
  { name: "projects", path: "/projects" },
  { name: "shelf", path: "/shelf" },
  { name: "running", path: "/running" },
];

export default function Nav() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const [prevPathname, setPrevPathname] = useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setIsOpen(false);
  }

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className={styles.navWrapper}>
      <div className={`${styles.navContainer} container`}>
        {/* Logo */}
        <Link href="/" className={styles.logo} aria-label="Soumya Deb home page">
          <span className={styles.logoFull}>soumya deb</span>
          <span className={styles.logoAbbr}>sd</span>
        </Link>

        {/* Right side controls */}
        <div className={styles.rightControls}>
          {/* Desktop Navigation */}
          <nav className={styles.desktopNav} aria-label="Desktop Navigation">
            <div className={styles.navLinks}>
              {navLinks.map((link) => {
                const isActive = pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    href={link.path}
                    className={`${styles.navLink} ${isActive ? styles.navLinkActive : ""}`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* Theme Toggle is always visible */}
          <ThemeToggle />

          {/* Mobile Hamburger Trigger */}
          <button
            className={`${styles.hamburger} ${isOpen ? styles.hamburgerOpen : ""}`}
            onClick={toggleMenu}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            <span className={styles.hamburgerLine} />
            <span className={styles.hamburgerLine} />
            <span className={styles.hamburgerLine} />
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`${styles.mobileOverlay} ${isOpen ? styles.mobileOverlayOpen : ""}`}
        onClick={closeMenu}
      />

      {/* Mobile Navigation Drawer */}
      <aside className={`${styles.mobileDrawer} ${isOpen ? styles.mobileDrawerOpen : ""}`}>
        <nav className={styles.mobileLinks} aria-label="Mobile Navigation">
          {navLinks.map((link) => {
            const isActive = pathname === link.path;
            return (
              <Link
                key={link.path}
                href={link.path}
                className={`${styles.mobileNavLink} ${isActive ? styles.mobileNavLinkActive : ""}`}
                onClick={closeMenu}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>
      </aside>
    </header>
  );
}
