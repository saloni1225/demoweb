"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Footer.module.css";

gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = ["Work", "About", "Services", "Contact"];
const SOCIAL_LINKS = [
  { label: "Twitter", href: "#" },
  { label: "Instagram", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Dribbble", href: "#" },
];

export default function Footer() {
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const wm = wordmarkRef.current;
    if (!wm) return;

    gsap.fromTo(
      wm,
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0, duration: 1.1, ease: "power3.out",
        scrollTrigger: { trigger: wm, start: "top 90%", once: true },
      }
    );
  }, []);

  return (
    <footer ref={sectionRef} className={styles.footer}>
      <div className={styles.topRule} />

      {/* ── Top bar ── */}
      <div className={styles.top}>
        <div className={styles.topLeft}>
          <span className={`t-label ${styles.logoMark}`}>STUDIO</span>
          <p className={styles.tagline}>
            Building the web&apos;s most<br />
            intentional experiences.
          </p>
        </div>

        <div className={styles.topRight}>
          <div className={styles.linksCol}>
            <span className={`t-label ${styles.colLabel}`}>Navigation</span>
            {NAV_LINKS.map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className={styles.footLink}>
                {l}
              </a>
            ))}
          </div>

          <div className={styles.linksCol}>
            <span className={`t-label ${styles.colLabel}`}>Social</span>
            {SOCIAL_LINKS.map((s) => (
              <a key={s.label} href={s.href} className={styles.footLink}>
                {s.label}
              </a>
            ))}
          </div>

          <div className={styles.linksCol}>
            <span className={`t-label ${styles.colLabel}`}>Contact</span>
            <a href="mailto:hello@studio.com" className={styles.footLink}>
              hello@studio.com
            </a>
            <a href="tel:+11234567890" className={styles.footLink}>
              +1 (123) 456-7890
            </a>
          </div>
        </div>
      </div>

      {/* ── Big wordmark ── */}
      <div ref={wordmarkRef} className={styles.wordmark} aria-hidden="true">
        STUDIO
      </div>

      {/* ── Bottom bar ── */}
      <div className={styles.bottom}>
        <span className={`t-label ${styles.copy}`}>
          © 2024 Studio. All rights reserved.
        </span>
        <span className={`t-label ${styles.copy}`}>
          Made with intention.
        </span>
      </div>
    </footer>
  );
}
