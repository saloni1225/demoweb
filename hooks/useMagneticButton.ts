import { useEffect, RefObject } from "react";
import { gsap } from "gsap";

/**
 * Applies a magnetic pull effect to a button/link.
 * Strength controls how far the element moves toward the cursor (0–1).
 */
export function useMagneticButton(
  ref: RefObject<HTMLElement | null>,
  strength = 0.38
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(hover: none)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width  / 2;
      const cy = rect.top  + rect.height / 2;
      gsap.to(el, {
        x: (e.clientX - cx) * strength,
        y: (e.clientY - cy) * strength,
        duration: 0.4,
        ease: "power2.out",
        overwrite: true,
      });
    };

    const onLeave = () => {
      gsap.to(el, {
        x: 0, y: 0,
        duration: 0.7,
        ease: "elastic.out(1, 0.5)",
        overwrite: true,
      });
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);

    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      gsap.set(el, { clearProps: "x,y" });
    };
  }, [ref, strength]);
}
