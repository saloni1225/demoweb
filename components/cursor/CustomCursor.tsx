"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import styles from "./CustomCursor.module.css";

export default function CustomCursor() {
  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Respect prefers-reduced-motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Touch devices don't need a cursor
    if (window.matchMedia("(hover: none)").matches) return;

    const dot  = dotRef.current!;
    const ring = ringRef.current!;

    // Show after first mousemove so cursor doesn't flash at 0,0
    gsap.set([dot, ring], { opacity: 0 });

    const onMove = (e: MouseEvent) => {
      gsap.set([dot, ring], { opacity: 1 });
      gsap.to(dot,  { x: e.clientX, y: e.clientY, duration: 0.08, ease: "none", overwrite: true });
      gsap.to(ring, { x: e.clientX, y: e.clientY, duration: 0.5,  ease: "power3.out", overwrite: true });
    };

    const onEnter = () => {
      gsap.to(ring, { scale: 2.4, opacity: 0.5, duration: 0.3, ease: "power3.out" });
      gsap.to(dot,  { scale: 0,   duration: 0.25 });
    };
    const onLeave = () => {
      gsap.to(ring, { scale: 1, opacity: 1, duration: 0.3, ease: "power3.out" });
      gsap.to(dot,  { scale: 1, duration: 0.25 });
    };

    // Attach to any interactive element — including ones added after mount
    const SELECTOR = "a, button, [data-cursor], input, textarea, label";

    const attachEvents = (root: ParentNode = document) => {
      root.querySelectorAll<Element>(SELECTOR).forEach((el) => {
        if ((el as HTMLElement).dataset.cursorBound) return;
        el.addEventListener("mouseenter", onEnter);
        el.addEventListener("mouseleave", onLeave);
        (el as HTMLElement).dataset.cursorBound = "1";
      });
    };

    attachEvents();

    const observer = new MutationObserver(() => attachEvents());
    observer.observe(document.body, { childList: true, subtree: true });

    window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div ref={dotRef}  className={styles.dot}  aria-hidden="true" />
      <div ref={ringRef} className={styles.ring} aria-hidden="true" />
    </>
  );
}
