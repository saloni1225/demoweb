"use client";

/**
 * PageTransition — wraps every navigation event with a GSAP overlay wipe.
 * Works with Next.js App Router by intercepting <a> clicks and using
 * window.history.pushState after the out-animation completes.
 *
 * For a single-page site this also functions as a "between-section"
 * reveal curtain that can be triggered programmatically via the
 * exported `triggerTransition()` utility.
 */

import { useEffect, useRef, useCallback } from "react";
import { gsap } from "gsap";
import styles from "./PageTransition.module.css";

// Shared singleton so any component can trigger the curtain
let _triggerRef: ((href: string) => void) | null = null;

export function triggerTransition(href: string) {
  _triggerRef?.(href);
}

export default function PageTransition() {
  const curtainRef = useRef<HTMLDivElement>(null);
  const labelRef   = useRef<HTMLSpanElement>(null);

  const runTransition = useCallback((href: string) => {
    const curtain = curtainRef.current;
    const label   = labelRef.current;
    if (!curtain) return;

    const tl = gsap.timeline();

    // In — curtain drops from top
    tl.fromTo(curtain,
      { clipPath: "inset(0 0 100% 0)", display: "flex" },
      { clipPath: "inset(0 0 0% 0)", duration: 0.55, ease: "power4.inOut" }
    );

    // Label
    if (label) {
      tl.fromTo(label,
        { y: 16, opacity: 0 },
        { y: 0,  opacity: 1, duration: 0.3, ease: "power3.out" },
        "-=0.2"
      );
    }

    // Navigate
    tl.call(() => {
      window.location.href = href;
    }, [], "-=0.05");

    // Out — curtain lifts (runs after new page loads, but we set it up anyway)
    tl.to(curtain, {
      clipPath: "inset(100% 0 0% 0)",
      duration: 0.6,
      ease: "power4.inOut",
      delay: 0.15,
      onComplete: () => gsap.set(curtain, { display: "none" }),
    });

  }, []);

  useEffect(() => {
    _triggerRef = runTransition;

    // On mount — run the "page entered" reveal (curtain already gone, wipe up)
    const curtain = curtainRef.current;
    if (!curtain) return;

    // If curtain is visible from a navigation, lift it
    const stored = sessionStorage.getItem("pt_active");
    if (stored) {
      sessionStorage.removeItem("pt_active");
      gsap.set(curtain, { display: "flex", clipPath: "inset(0 0 0% 0)" });
      gsap.to(curtain, {
        clipPath: "inset(100% 0 0% 0)",
        duration: 0.75,
        ease: "power4.inOut",
        delay: 0.1,
        onComplete: () => gsap.set(curtain, { display: "none" }),
      });
    }

    // Intercept internal <a> links
    const onClick = (e: MouseEvent) => {
      const target = (e.target as Element).closest("a");
      if (!target) return;
      const href = target.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
      if (target.getAttribute("target") === "_blank") return;

      e.preventDefault();
      sessionStorage.setItem("pt_active", "1");
      runTransition(href);
    };

    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      _triggerRef = null;
    };
  }, [runTransition]);

  return (
    <div
      ref={curtainRef}
      className={styles.curtain}
      aria-hidden="true"
      style={{ display: "none" }}
    >
      <span ref={labelRef} className={`t-label ${styles.label}`}>
        Loading
      </span>
    </div>
  );
}
