"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import styles from "./PageIntro.module.css";
import { INTRO_DONE } from "@/lib/timing";

export default function PageIntro() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const barRef     = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const wordRef    = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Skip on reduced motion — just hide instantly
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(overlayRef.current, { display: "none" });
      return;
    }

    const overlay  = overlayRef.current!;
    const bar      = barRef.current!;
    const counter  = counterRef.current!;
    const word     = wordRef.current!;

    // Lock scroll during intro
    document.body.style.overflow = "hidden";

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = "";
      },
    });

    // Count 0 → 100
    const obj = { val: 0 };
    tl.to(obj, {
      val: 100,
      duration: 1.6,
      ease: "power2.inOut",
      onUpdate: () => {
        counter.textContent = String(Math.round(obj.val)).padStart(2, "0");
      },
    }, 0);

    // Progress bar
    tl.fromTo(bar,
      { scaleX: 0 },
      { scaleX: 1, duration: 1.6, ease: "power2.inOut", transformOrigin: "left" },
      0
    );

    // Word reveal
    tl.fromTo(word,
      { clipPath: "inset(0 100% 0 0)" },
      { clipPath: "inset(0 0% 0 0)", duration: 0.8, ease: "power4.out" },
      0.5
    );

    // Overlay splits and exits
    tl.to(overlay, {
      clipPath: "inset(0 0 100% 0)",
      duration: 0.9,
      ease: "power4.inOut",
    }, INTRO_DONE - 0.9);

    // Fade out completely
    tl.set(overlay, { display: "none" }, "+=0.01");

  }, []);

  return (
    <div ref={overlayRef} className={styles.overlay}>
      <div className={styles.inner}>
        <div ref={wordRef} className={styles.word}>STUDIO</div>
        <div className={styles.bottom}>
          <div ref={barRef} className={styles.bar} />
          <span ref={counterRef} className={`t-label ${styles.counter}`}>00</span>
        </div>
      </div>
    </div>
  );
}
