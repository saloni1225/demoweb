"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Testimonials.module.css";

gsap.registerPlugin(ScrollTrigger);

const TESTIMONIALS = [
  {
    quote: "They don't just build websites. They build moments. Every frame, every transition — felt like it was made for us.",
    author: "Mia Nakamura",
    role: "Creative Director, Forma Studio",
  },
  {
    quote: "The level of craft here is rare. They pushed the brief further than we imagined possible and delivered something genuinely extraordinary.",
    author: "James Okafor",
    role: "Founder, Meridian HQ",
  },
  {
    quote: "From strategy to final pixel, this team held a creative standard we'd only seen at the top agencies. But they move faster and care more.",
    author: "Selin Koç",
    role: "Brand Lead, Aether Labs",
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLSpanElement>(null);
  const roleRef = useRef<HTMLSpanElement>(null);
  const animatingRef = useRef(false);
  const activeRef = useRef(0);
  const [activeDot, setActiveDot] = useState(0);

  const transitionTo = (nextIdx: number) => {
    if (animatingRef.current || nextIdx === activeRef.current) return;
    animatingRef.current = true;

    const q = quoteRef.current;
    const n = nameRef.current;
    const r = roleRef.current;
    if (!q || !n || !r) return;

    const tl = gsap.timeline({
      onComplete: () => { animatingRef.current = false; },
    });

    // Out
    tl.to([q, n, r], {
      y: -20, opacity: 0, duration: 0.32,
      ease: "power2.in", stagger: 0.03,
    });

    // Swap DOM content mid-animation — no React re-render needed
    tl.call(() => {
      const t = TESTIMONIALS[nextIdx];
      q.textContent = `\u201c${t.quote}\u201d`;
      n.textContent = t.author;
      r.textContent = t.role;
      activeRef.current = nextIdx;
      setActiveDot(nextIdx);
    });

    // In
    tl.fromTo(
      [q, n, r],
      { y: 22, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.55, ease: "power3.out", stagger: 0.05 }
    );
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Set initial content from ref (avoids hydration mismatch)
    if (quoteRef.current) quoteRef.current.textContent = `\u201c${TESTIMONIALS[0].quote}\u201d`;
    if (nameRef.current)  nameRef.current.textContent  = TESTIMONIALS[0].author;
    if (roleRef.current)  roleRef.current.textContent  = TESTIMONIALS[0].role;

    gsap.fromTo(
      [quoteRef.current, nameRef.current, roleRef.current],
      { y: 24, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.9, stagger: 0.1,
        scrollTrigger: { trigger: section, start: "top 72%", once: true },
      }
    );
  }, []);

  return (
    <section ref={sectionRef} className={styles.section}>
      <div className={styles.inner}>
        <span className={`t-label ${styles.label}`}>What clients say</span>

        <div className={styles.quoteWrap}>
          <div ref={quoteRef} className={styles.quote} />
          <div className={styles.author}>
            <span ref={nameRef} className={styles.authorName} />
            <span className={styles.authorSep}>—</span>
            <span ref={roleRef} className={`t-label ${styles.authorRole}`} />
          </div>
        </div>

        <div className={styles.dots}>
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              className={`${styles.dot} ${i === activeDot ? styles.dotActive : ""}`}
              onClick={() => transitionTo(i)}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>

      <div className={styles.bigQuote} aria-hidden="true">&ldquo;</div>
    </section>
  );
}
