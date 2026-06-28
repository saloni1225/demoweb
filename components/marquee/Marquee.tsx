"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Marquee.module.css";

gsap.registerPlugin(ScrollTrigger);

const ITEMS = [
  "Motion Design", "—", "Frontend Engineering", "—",
  "Brand Identity", "—", "Creative Direction", "—",
  "Interactive Experiences", "—", "3D & WebGL", "—",
  "Editorial Design", "—",
];

interface Props {
  speed?: number;
  direction?: "left" | "right";
}

export default function Marquee({ speed = 1, direction = "left" }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const stRef    = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    // Measure after paint so width is accurate
    const rafId = requestAnimationFrame(() => {
      const totalWidth = track.scrollWidth / 2;
      if (totalWidth <= 0) return;

      const dur = totalWidth / (80 * speed);
      const sign = direction === "left" ? -1 : 1;

      tweenRef.current = gsap.to(track, {
        x: sign * totalWidth,
        duration: dur,
        ease: "none",
        repeat: -1,
        modifiers: {
          // unitize keeps sign-aware modulo: always stays within one copy
          x: gsap.utils.unitize(
            (x) => (((parseFloat(x) % totalWidth) + totalWidth) % totalWidth) * sign,
            "px"
          ),
        },
      });

      stRef.current = ScrollTrigger.create({
        trigger: track.parentElement,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          const tween = tweenRef.current;
          if (!tween) return;
          // Guard against NaN / Infinity from getVelocity()
          const vel = self.getVelocity();
          const safeVel = Number.isFinite(vel) ? vel : 0;
          const ts = Math.max(0.1, 0.4 + safeVel * 0.00008);
          gsap.to(tween, { timeScale: ts, duration: 0.4, overwrite: true });
        },
      });
    });

    return () => {
      cancelAnimationFrame(rafId);
      tweenRef.current?.kill();
      stRef.current?.kill();
      // Clean up will-change to free GPU layer
      if (track) track.style.willChange = "auto";
    };
  }, [speed, direction]);

  const repeated = [...ITEMS, ...ITEMS, ...ITEMS];

  return (
    <div className={styles.outer}>
      <div className={styles.inner}>
        <div ref={trackRef} className={styles.track}>
          {repeated.map((item, i) => (
            <span key={i} className={styles.item}>
              {item === "—"
                ? <span className={styles.sep}>—</span>
                : <span className={styles.word}>{item}</span>
              }
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
