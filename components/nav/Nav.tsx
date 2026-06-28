"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Nav.module.css";
import { useMagneticButton } from "@/hooks/useMagneticButton";
import { NAV_ENTER } from "@/lib/timing";

gsap.registerPlugin(ScrollTrigger);

export default function Nav() {
  const navRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  useMagneticButton(ctaRef, 0.3);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    // Reduced motion: show immediately
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(nav, { opacity: 1, y: 0 });
    } else {
      gsap.fromTo(nav,
        { y: -20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.0, delay: NAV_ENTER, ease: "power3.out" }
      );
    }

    ScrollTrigger.create({
      start: "top -80px",
      onEnter: () => {
        gsap.to(nav, { paddingTop: 16, paddingBottom: 16, duration: 0.4, ease: "power2.out" });
        nav.classList.add(styles.navScrolled);
      },
      onLeaveBack: () => {
        gsap.to(nav, { paddingTop: 28, paddingBottom: 28, duration: 0.4, ease: "power2.out" });
        nav.classList.remove(styles.navScrolled);
      },
    });
  }, []);

  return (
    <nav ref={navRef} className={styles.nav} style={{ opacity: 0 }}>
      <a href="/" className={styles.logo}>
        <span className={`t-label ${styles.logoText}`}>STUDIO</span>
      </a>
      <ul className={styles.links}>
        {["Work", "About", "Services", "Contact"].map((item) => (
          <li key={item}>
            <a href={`#${item.toLowerCase()}`} className={styles.link}>
              <span className={styles.linkText}>{item}</span>
              <span className={styles.linkUnderline} />
            </a>
          </li>
        ))}
      </ul>
      <div className={styles.cta}>
        <a ref={ctaRef} href="#contact" className={styles.ctaBtn} data-cursor>Start a project</a>
      </div>
    </nav>
  );
}
