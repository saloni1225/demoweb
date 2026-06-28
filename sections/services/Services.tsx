"use client";

import { useEffect, useRef } from "react";
import styles from "./Services.module.css";
import { initServicesEntrance } from "@/animations/servicesAnimations";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const SERVICES = [
  { num: "01", title: "Brand Identity",     desc: "We craft brand systems that carry meaning — from mark to motion. Logos, colour systems, typography, and the rules that make them cohere.", tags: ["Strategy", "Visual Identity", "Guidelines"] },
  { num: "02", title: "Web Experience",     desc: "Sites that move with intention. We engineer cinematic digital experiences using Next.js, GSAP, and WebGL — pushing what the browser can feel like.", tags: ["Next.js", "GSAP", "WebGL"] },
  { num: "03", title: "Motion Design",      desc: "Animation is not decoration. It is direction. We use motion to guide attention, communicate hierarchy, and make interfaces feel alive.", tags: ["After Effects", "GSAP", "Rive"] },
  { num: "04", title: "Creative Direction", desc: "For brands in pivotal moments. We step in as a strategic creative partner — shaping visual language, campaign logic, and long-term aesthetic direction.", tags: ["Art Direction", "Concepting", "Production"] },
  { num: "05", title: "3D & Spatial",       desc: "From product renders to immersive environments. We bridge the physical and digital through Blender, Three.js, and real-time 3D experiences.", tags: ["Blender", "Three.js", "Spline"] },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinWrapRef = useRef<HTMLDivElement>(null);
  const trackRef   = useRef<HTMLDivElement>(null);
  const stRef      = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const pinWrap = pinWrapRef.current;
    const track   = trackRef.current;
    if (!section || !pinWrap || !track) return;

    initServicesEntrance(section);

    if (window.matchMedia("(max-width: 768px)").matches) return;

    // Wait for document fonts + double RAF so layout is fully settled
    const setup = () => {
      requestAnimationFrame(() => requestAnimationFrame(() => {
        const totalWidth = track.scrollWidth - pinWrap.clientWidth;
        if (totalWidth <= 0) return;

        stRef.current = ScrollTrigger.create({
          trigger: pinWrap,
          start: "top top",
          end: () => `+=${totalWidth + window.innerHeight * 0.4}`,
          pin: true,
          anticipatePin: 1,
          scrub: 1.0,
          invalidateOnRefresh: true, // re-measures on resize
          onUpdate: (self) => {
            gsap.set(track, { x: -totalWidth * self.progress });
          },
        });
      }));
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(setup);
    } else {
      setup();
    }

    return () => stRef.current?.kill();
  }, []);

  return (
    <section ref={sectionRef} className={styles.section} id="services">
      <div className={styles.header}>
        <span data-services="label" className={`t-label ${styles.label}`} style={{ opacity: 0 }}>
          What we do
        </span>
        <div data-services="intro" className={`t-display-sm ${styles.intro}`} style={{ clipPath: "inset(0 0 100% 0)" }}>
          Our disciplines
        </div>
      </div>

      <div ref={pinWrapRef} className={styles.pinWrap}>
        <div className={styles.pinInner}>
          <div ref={trackRef} className={styles.track}>
            {SERVICES.map((svc) => (
              <div key={svc.num} className={styles.card}>
                <div className={styles.cardTop}>
                  <span className={`t-label ${styles.cardNum}`}>{svc.num}</span>
                  <div className={styles.cardDivider} />
                </div>
                <h3 className={styles.cardTitle}>{svc.title}</h3>
                <p className={styles.cardDesc}>{svc.desc}</p>
                <div className={styles.cardTags}>
                  {svc.tags.map((t) => <span key={t} className={styles.cardTag}>{t}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
