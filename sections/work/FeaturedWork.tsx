"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import styles from "./FeaturedWork.module.css";
import { initWorkRows } from "@/animations/workAnimations";

const PROJECTS = [
  {
    num: "001", title: "Forma Studio",    year: "2024",
    tags: ["Brand Identity", "Web"],
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80&auto=format",
  },
  {
    num: "002", title: "Meridian HQ",     year: "2024",
    tags: ["Web Experience", "Motion"],
    src: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80&auto=format",
  },
  {
    num: "003", title: "Aether Labs",     year: "2023",
    tags: ["3D", "Creative Direction"],
    src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80&auto=format",
  },
  {
    num: "004", title: "Solstice",        year: "2023",
    tags: ["Brand Identity", "Motion"],
    src: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=600&q=80&auto=format",
  },
  {
    num: "005", title: "Vanta Systems",   year: "2022",
    tags: ["Web Experience", "3D"],
    src: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=600&q=80&auto=format",
  },
];

export default function FeaturedWork() {
  const sectionRef    = useRef<HTMLElement>(null);
  const floatRef      = useRef<HTMLDivElement>(null);
  const floatImgRef   = useRef<HTMLImageElement>(null);
  const mousePos      = useRef({ x: 0, y: 0 });
  const curPos        = useRef({ x: 0, y: 0 });
  const rafRef        = useRef<number>(0);
  const visibleRef    = useRef(false);
  const [hoveredNum, setHoveredNum] = useState<string | null>(null);

  // Smooth lerp loop — runs once, never restarted
  useEffect(() => {
    const loop = () => {
      const el = floatRef.current;
      if (el && visibleRef.current) {
        curPos.current.x += (mousePos.current.x - curPos.current.x) * 0.1;
        curPos.current.y += (mousePos.current.y - curPos.current.y) * 0.1;
        el.style.transform = `translate(${curPos.current.x}px, ${curPos.current.y}px) translateY(-50%)`;
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;
    initWorkRows(sectionRef.current);
  }, []);

  const onRowEnter = (src: string) => {
    const el = floatRef.current;
    const img = floatImgRef.current;
    if (!el || !img) return;
    img.src = src;
    visibleRef.current = true;
    gsap.to(el, { opacity: 1, scale: 1, duration: 0.35, ease: "power3.out" });
  };

  const onRowLeave = () => {
    const el = floatRef.current;
    if (!el) return;
    visibleRef.current = false;
    gsap.to(el, { opacity: 0, scale: 0.88, duration: 0.3, ease: "power2.in" });
    setHoveredNum(null);
  };

  const onMouseMove = (e: React.MouseEvent) => {
    mousePos.current = { x: e.clientX + 28, y: e.clientY };
  };

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      id="featured"
      onMouseMove={onMouseMove}
    >
      <div className={styles.header}>
        <span className={`t-label ${styles.label}`}>Featured work</span>
        <span className={`t-label ${styles.count}`}>{PROJECTS.length} projects</span>
      </div>

      <div className={styles.rows}>
        {PROJECTS.map((p) => (
          <div
            key={p.num}
            data-work-row
            className={`${styles.row}
              ${hoveredNum === p.num ? styles.rowActive : ""}
              ${hoveredNum && hoveredNum !== p.num ? styles.rowDim : ""}`}
            onMouseEnter={() => { setHoveredNum(p.num); onRowEnter(p.src); }}
            onMouseLeave={onRowLeave}
            data-cursor
          >
            <div data-work="line"  className={styles.rowLine}  />
            <span data-work="num"  className={`t-label ${styles.rowNum}`}  style={{ opacity: 0 }}>{p.num}</span>
            <div  data-work="title" className={styles.rowTitle} style={{ clipPath: "inset(0 0 100% 0)" }}>{p.title}</div>
            <div  data-work="tags" className={styles.rowTags}  style={{ opacity: 0 }}>
              {p.tags.map((t) => <span key={t} className={styles.rowTag}>{t}</span>)}
            </div>
            <span className={`t-label ${styles.rowYear}`}>{p.year}</span>
            <span className={styles.rowArrow}>↗</span>
          </div>
        ))}
        <div className={styles.finalLine} />
      </div>

      {/* Lerp-tracked float image — always mounted, opacity-toggled */}
      <div
        ref={floatRef}
        className={styles.floatImg}
        style={{ opacity: 0, scale: "0.88", position: "fixed", top: 0, left: 0, pointerEvents: "none" }}
        aria-hidden="true"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={floatImgRef} src={undefined} alt="" width={800} height={600} draggable={false} className={styles.floatImgEl} />
      </div>
    </section>
  );
}
