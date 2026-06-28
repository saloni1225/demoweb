"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";
import styles from "./Gallery.module.css";
import { initGalleryEntrance, initGalleryItems } from "@/animations/galleryAnimations";

const ALL_ITEMS = [
  { id: "g01", src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900&q=85&auto=format", alt: "Abstract gradient",  label: "Motion Study #1",  tag: "2024",     size: "tall" },
  { id: "g02", src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=85&auto=format", alt: "Architecture",        label: "Forma — Brand",   tag: "Identity",  size: "wide" },
  { id: "g03", src: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=900&q=85&auto=format", alt: "Color palette",       label: "Solstice — Web",  tag: "2023",      size: "sm" },
  { id: "g04", src: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=900&q=85&auto=format",alt: "Abstract light",     label: "Vanta — 3D",     tag: "Motion",    size: "sm" },
  { id: "g05", src: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=900&q=85&auto=format",alt: "Interior editorial", label: "Meridian HQ",    tag: "Web",       size: "wide" },
  { id: "g06", src: "https://images.unsplash.com/photo-1618556450994-a6a128ef0d9d?w=900&q=85&auto=format",alt: "Bold type",          label: "Type Study",     tag: "2022",      size: "sm" },
];

const FILTERS = ["All", "Identity", "Web", "Motion", "3D"];

export default function Gallery() {
  const sectionRef  = useRef<HTMLElement>(null);
  const gridRef     = useRef<HTMLDivElement>(null);
  const [filter, setFilter]     = useState("All");
  const [visible, setVisible]   = useState(ALL_ITEMS);
  const animatingRef = useRef(false);

  useEffect(() => {
    if (!sectionRef.current) return;
    initGalleryEntrance(sectionRef.current);
    initGalleryItems(sectionRef.current);
  }, []);

  const changeFilter = useCallback((next: string) => {
    if (next === filter || animatingRef.current) return;
    animatingRef.current = true;

    const grid = gridRef.current;
    if (!grid) return;

    const items = grid.querySelectorAll<HTMLElement>("[data-gallery-item]");

    // Exit current items
    gsap.to(items, {
      opacity: 0,
      scale: 0.94,
      y: -12,
      duration: 0.28,
      ease: "power2.in",
      stagger: 0.03,
      onComplete: () => {
        // Clean up will-change on exited items
        items.forEach((el) => (el.style.willChange = "auto"));

        const nextItems = next === "All"
          ? ALL_ITEMS
          : ALL_ITEMS.filter((g) => g.tag === next);

        setFilter(next);
        setVisible(nextItems);

        // After React re-renders, run entrance on new items
        requestAnimationFrame(() => requestAnimationFrame(() => {
          if (!sectionRef.current) return;
          initGalleryItems(sectionRef.current);
          animatingRef.current = false;
        }));
      },
    });
  }, [filter]);

  return (
    <section ref={sectionRef} className={styles.section} id="gallery">
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <span data-gallery="label" className={`t-label ${styles.label}`} style={{ opacity: 0 }}>
            Image gallery
          </span>
          <div data-gallery="heading" className={`t-display-sm ${styles.heading}`} style={{ clipPath: "inset(0 0 100% 0)" }}>
            Process &amp;<br />texture
          </div>
        </div>

        <div className={styles.filters}>
          {FILTERS.map((f) => (
            <button
              key={f}
              className={`${styles.filterBtn} ${f === filter ? styles.filterActive : ""}`}
              onClick={() => changeFilter(f)}
              data-cursor
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div ref={gridRef} className={styles.grid}>
        {visible.map((item) => (
          <div
            key={item.id}
            data-gallery-item
            className={`${styles.item} ${styles[`item--${item.size}`]}`}
            style={{ clipPath: "inset(0 0 100% 0)" }}
            data-cursor
          >
            <div data-gi-img className={styles.imgWrap}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt={item.alt}
                className={styles.img}
                loading="lazy"
                width={900}
                height={600}
                style={{ aspectRatio: "3/2" }}
                draggable={false}
              />
            </div>

            <div data-gi-meta className={styles.meta} style={{ opacity: 0, transform: "translateY(12px)" }}>
              <span className={styles.metaLabel}>{item.label}</span>
              <span className={`t-label ${styles.metaTag}`}>{item.tag}</span>
            </div>

            <span className={`t-label ${styles.index}`}>{item.id}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
