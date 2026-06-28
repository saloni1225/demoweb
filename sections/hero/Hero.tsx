"use client";

import { useEffect, useRef } from "react";
import styles from "./Hero.module.css";
import { HERO_ENTER } from "@/lib/timing";
import {
  runHeroEntrance,
  initMouseParallax,
  initScrollingLine,
} from "@/animations/heroAnimations";

const SHARDS = [
  // [x%, y%, w, h, rotation, depth, opacity]
  { x: 8, y: 18, w: 1, h: 120, r: 22, d: 0.6, o: 0.25 },
  { x: 88, y: 8, w: 120, h: 1, r: -8, d: 0.9, o: 0.2 },
  { x: 75, y: 65, w: 1.5, h: 80, r: -34, d: 1.2, o: 0.18 },
  { x: 14, y: 72, w: 60, h: 1, r: 12, d: 0.7, o: 0.22 },
  { x: 60, y: 12, w: 1, h: 50, r: 50, d: 1.5, o: 0.15 },
  { x: 92, y: 45, w: 40, h: 1.5, r: -20, d: 0.5, o: 0.20 },
  { x: 35, y: 88, w: 1, h: 70, r: 8, d: 1.1, o: 0.18 },
  { x: 50, y: 5, w: 3, h: 3, r: 45, d: 1.8, o: 0.35 },
  { x: 20, y: 48, w: 2, h: 2, r: 0, d: 0.8, o: 0.28 },
  { x: 82, y: 82, w: 2.5, h: 2.5, r: 0, d: 1.3, o: 0.22 },
];

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);
  const line3Ref = useRef<HTMLDivElement>(null);
  const descriptorRef = useRef<HTMLParagraphElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const counterLabelRef = useRef<HTMLSpanElement>(null);
  const counterNumRef = useRef<HTMLSpanElement>(null);
  const scrollLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const shards = containerRef.current.querySelectorAll("[data-depth]");

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tl = runHeroEntrance({
      eyebrow: eyebrowRef.current,
      line1: line1Ref.current,
      line2: line2Ref.current,
      line3: line3Ref.current,
      descriptor: descriptorRef.current,
      scrollHint: scrollHintRef.current,
      counterLabel: counterLabelRef.current,
      counterNum: counterNumRef.current,
      shards,
    }, prefersReduced ? 0 : HERO_ENTER);

    const cleanupParallax = initMouseParallax(containerRef.current);

    if (scrollLineRef.current) {
      initScrollingLine(scrollLineRef.current);
    }

    return () => {
      tl.kill();
      cleanupParallax();
    };
  }, []);

  return (
    <section ref={containerRef} className={styles.hero} aria-label="Hero">
      {/* ── Background Shards ── */}
      <div className={styles.shardLayer} aria-hidden="true">
        {SHARDS.map((s, i) => (
          <div
            key={i}
            data-depth={s.d}
            className={styles.shard}
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: s.w < 4 ? `${s.w}px` : `${s.w}px`,
              height: s.h < 4 ? `${s.h}px` : `${s.h}px`,
              transform: `rotate(${s.r}deg)`,
              opacity: s.o,
            }}
          />
        ))}

        {/* Accent dot — the singular pop of color */}
        <div
          data-depth="2"
          className={styles.accentDot}
          style={{ left: "67%", top: "38%" }}
        />
      </div>

      {/* ── Noise Texture Overlay ── */}
      <div className={styles.noise} aria-hidden="true" />

      {/* ── Navigation ── */}
      <div className={styles.navSlot}>
        <span ref={eyebrowRef} className={`t-label ${styles.eyebrow}`} style={{ opacity: 0 }}>
          Est. 2019 &nbsp;·&nbsp; Digital Studio
        </span>
        <span className={`t-label ${styles.eyebrowRight}`} style={{ opacity: 0 }}>
          {/* right side populated by Nav */}
        </span>
      </div>

      {/* ── Main Title ── */}
      <div className={styles.titleBlock}>
        <div
          ref={line1Ref}
          className={`t-display ${styles.titleLine}`}
          style={{ clipPath: "inset(0 0 100% 0)" }}
        >
          Crafting
        </div>
        <div
          ref={line2Ref}
          className={`t-display ${styles.titleLine} ${styles.titleLineIndent}`}
          style={{ clipPath: "inset(0 0 100% 0)" }}
        >
          Digital
          <span className={styles.accentWord}> Wonder</span>
        </div>
        <div
          ref={line3Ref}
          className={`t-display ${styles.titleLine} ${styles.titleLineRight}`}
          style={{ clipPath: "inset(0 0 100% 0)" }}
        >
          Since '19
        </div>
      </div>

      {/* ── Descriptor ── */}
      <p
        ref={descriptorRef}
        className={`t-body ${styles.descriptor}`}
        style={{ opacity: 0 }}
      >
        We build cinematic digital experiences<br />
        for brands that demand the extraordinary.
      </p>

      {/* ── Counter (bottom-left) ── */}
      <div className={styles.counter}>
        <span ref={counterLabelRef} className="t-label" style={{ opacity: 0 }}>
          Projects shipped
        </span>
        <span ref={counterNumRef} className={styles.counterNum} style={{ opacity: 0 }}>
          127
        </span>
      </div>

      {/* ── Scroll Hint (bottom-center) ── */}
      <div ref={scrollHintRef} className={styles.scrollHint} style={{ opacity: 0 }}>
        <span className="t-label">Scroll</span>
        <div className={styles.scrollTrack}>
          <div ref={scrollLineRef} className={styles.scrollLine} />
        </div>
      </div>

      {/* ── Status badge (bottom-right) ── */}
      <div className={styles.statusBadge}>
        <span className={styles.statusDot} />
        <span className="t-label">Available for work</span>
      </div>
    </section>
  );
}
