"use client";

import { useEffect, useRef } from "react";
import styles from "./About.module.css";
import { initAboutEntrance, initStatCounters } from "@/animations/aboutAnimations";

const STATS = [
  { value: 7, suffix: "", label: "Years in practice" },
  { value: 127, suffix: "+", label: "Projects delivered" },
  { value: 3, suffix: "", label: "Disciplines" },
  { value: 14, suffix: "", label: "Awards won" },
];

const BODY_LINES = [
  "We are a boutique digital studio obsessed with the",
  "intersection of motion, code, and editorial craft.",
  " ",
  "Every project begins with a question: what would",
  "this feel like if it were truly unforgettable? That",
  "question drives everything — from the first pixel",
  "to the final frame.",
  " ",
  "We work with brands that understand that the web",
  "is not a brochure. It is a stage.",
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    initAboutEntrance(sectionRef.current);
    initStatCounters(sectionRef.current);
  }, []);

  return (
    <section ref={sectionRef} className={styles.about} id="about">
      {/* ── Top rule ── */}
      <div data-about="divider" className={styles.divider} />

      <div className={styles.inner}>
        {/* ── Left column ── */}
        <div className={styles.left}>
          <span data-about="label" className={`t-label ${styles.sectionLabel}`}>
            About the studio
          </span>

          <div className={styles.statsGrid}>
            {STATS.map((s) => (
              <div
                key={s.label}
                data-about="stat"
                className={styles.statItem}
                style={{ clipPath: "inset(0 0 100% 0)" }}
              >
                <span
                  className={styles.statNum}
                  data-count={s.value}
                  data-suffix={s.suffix}
                >
                  00
                </span>
                <span className={`t-label ${styles.statLabel}`}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right column ── */}
        <div className={styles.right}>
          <div className={styles.bodyText}>
            {BODY_LINES.map((line, i) =>
              line.trim() === "" ? (
                <div key={i} className={styles.spacerLine} />
              ) : (
                <div
                  key={i}
                  data-about="line"
                  className={styles.bodyLine}
                  style={{ opacity: 0 }}
                >
                  {line}
                </div>
              )
            )}
          </div>

          <div className={styles.signatureRow}>
            <a href="#work" className={styles.cta} data-cursor>
              <span className={styles.ctaText}>View our work</span>
              <span className={styles.ctaArrow}>↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
