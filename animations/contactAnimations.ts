import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initContactEntrance(section: HTMLElement) {
  const label   = section.querySelector<HTMLElement>("[data-contact='label']");
  const heading = section.querySelector<HTMLElement>("[data-contact='heading']");
  const sub     = section.querySelector<HTMLElement>("[data-contact='sub']");
  const fields  = section.querySelectorAll<HTMLElement>("[data-contact='field']");
  const btn     = section.querySelector<HTMLElement>("[data-contact='btn']");

  const tl = gsap.timeline({
    scrollTrigger: { trigger: section, start: "top 72%", once: true },
  });

  if (label)   tl.fromTo(label,   { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0);
  if (heading) tl.fromTo(heading, { clipPath: "inset(0 0 100% 0)", y: 28 }, { clipPath: "inset(0 0 0% 0)", y: 0, duration: 1.1, ease: "power4.out" }, 0.1);
  if (sub)     tl.fromTo(sub,     { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0.35);

  fields.forEach((f, i) => {
    tl.fromTo(f, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, ease: "power3.out" }, 0.3 + i * 0.1);
  });

  if (btn) tl.fromTo(btn, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, 0.7);
}

/**
 * Imperative magnetic effect — kept for use in non-hook contexts (e.g. contactAnimations).
 * Prefer the useMagneticButton hook for React components.
 */
export function initMagneticButton(btn: HTMLElement): () => void {
  if (window.matchMedia("(hover: none)").matches)                    return () => {};
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  const onMove = (e: MouseEvent) => {
    const rect = btn.getBoundingClientRect();
    const cx   = rect.left + rect.width  / 2;
    const cy   = rect.top  + rect.height / 2;
    gsap.to(btn, { x: (e.clientX - cx) * 0.38, y: (e.clientY - cy) * 0.38, duration: 0.4, ease: "power2.out", overwrite: true });
  };
  const onLeave = () => {
    gsap.to(btn, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.5)", overwrite: true });
  };

  btn.addEventListener("mousemove", onMove);
  btn.addEventListener("mouseleave", onLeave);

  return () => {
    btn.removeEventListener("mousemove", onMove);
    btn.removeEventListener("mouseleave", onLeave);
  };
}
