"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Showcase.module.css";
import {
  initImageMaskReveals,
  initImageParallax,
  initShowcaseLabel,
} from "@/animations/showcaseAnimations";

const IMAGES = [
  {
    id: "01",
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=85&auto=format",
    alt: "Architectural detail",
    title: "Forma Studio",
    category: "Brand Identity",
    year: "2024",
    aspect: "portrait", // tall
  },
  {
    id: "02",
    src: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=85&auto=format",
    alt: "Editorial interior",
    title: "Meridian HQ",
    category: "Web Experience",
    year: "2024",
    aspect: "landscape", // wide
  },
  {
    id: "03",
    src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=85&auto=format",
    alt: "Abstract motion",
    title: "Aether Labs",
    category: "Motion + Code",
    year: "2023",
    aspect: "square",
  },
];

export default function Showcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    initShowcaseLabel(section);
    initImageMaskReveals(section);
    initImageParallax(section);
  }, []);

  return (
    <section ref={sectionRef} className={styles.showcase} id="work">
      {/* ── Header ── */}
      <div className={styles.header}>
        <span
          data-showcase="label"
          className={`t-label ${styles.sectionLabel}`}
          style={{ opacity: 0 }}
        >
          Selected work
        </span>
        <div
          data-showcase="heading"
          className={`t-display-sm ${styles.heading}`}
          style={{ clipPath: "inset(0 0 100% 0)" }}
        >
          Where craft
          <br />
          meets intention
        </div>
      </div>

      {/* ── Grid ── */}
      <div className={styles.grid}>
        {IMAGES.map((img, i) => (
          <div
            key={img.id}
            data-showcase-item
            className={`${styles.item} ${styles[`item--${img.aspect}`]} ${styles[`item--${i}`]}`}
            onMouseEnter={() => setHoveredId(img.id)}
            onMouseLeave={() => setHoveredId(null)}
            data-cursor
          >
            {/* ── Image mask container ── */}
            <div
              data-mask
              className={styles.maskWrap}
              style={{ clipPath: "inset(100% 0 0% 0)" }}
            >
              <div data-inner className={styles.imageInner}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.src}
                  alt={img.alt}
                  className={styles.image}
                  loading="lazy"
                  width={800} height={600} draggable={false}
                />
              </div>

              {/* ── Hover overlay ── */}
              <div
                className={styles.overlay}
                style={{ opacity: hoveredId === img.id ? 1 : 0 }}
              >
                <div className={styles.overlayInner}>
                  <span className={`t-label ${styles.overlayCategory}`}>
                    {img.category}
                  </span>
                  <span className={styles.overlayTitle}>{img.title}</span>
                  <span className={`t-label ${styles.overlayYear}`}>{img.year}</span>
                </div>
                <span className={styles.overlayArrow}>↗</span>
              </div>
            </div>

            {/* ── Below-image meta ── */}
            <div className={styles.meta}>
              <span className={`t-label ${styles.metaIndex}`}>{img.id}</span>
              <span className={styles.metaTitle}>{img.title}</span>
              <span className={`t-label ${styles.metaCat}`}>{img.category}</span>
            </div>
          </div>
        ))}
      </div>

      {/* ── Footer row ── */}
      <div className={styles.footer}>
        <a href="#work" className={styles.viewAll} data-cursor>
          <span>View all projects</span>
          <span className={styles.viewAllArrow}>→</span>
        </a>
        <span className={`t-label ${styles.footerNote}`}>
          Full case studies available on request
        </span>
      </div>
    </section>
  );
}
