import { cleanWillChange } from "@/lib/animUtils";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initImageMaskReveals(section: HTMLElement) {
  const items = section.querySelectorAll<HTMLElement>("[data-showcase-item]");

  items.forEach((item, i) => {
    const mask = item.querySelector<HTMLElement>("[data-mask]");
    const inner = item.querySelector<HTMLElement>("[data-inner]");

    if (!mask || !inner) return;

    // Curtain lift
    gsap.fromTo(
      mask,
      { clipPath: "inset(100% 0 0% 0)" },
      {
        clipPath: "inset(0% 0 0% 0)",
        duration: 1.3,
        ease: "power4.inOut",
        scrollTrigger: {
          trigger: item,
          start: "top 78%",
          once: true,
        },
        delay: i * 0.18,
        onComplete: () => cleanWillChange(mask),
      }
    );

    // Inner image scales down slightly during reveal (starts large)
    gsap.fromTo(
      inner,
      { scale: 1.14 },
      {
        scale: 1,
        duration: 1.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: item,
          start: "top 78%",
          once: true,
        },
        delay: i * 0.18,
      }
    );
  });
}

export function initImageParallax(section: HTMLElement) {
  const items = section.querySelectorAll<HTMLElement>("[data-showcase-item]");

  items.forEach((item) => {
    const inner = item.querySelector<HTMLElement>("[data-inner]");
    if (!inner) return;

    gsap.to(inner, {
      y: "-8%",
      ease: "none",
      scrollTrigger: {
        trigger: item,
        start: "top bottom",
        end: "bottom top",
        scrub: 1.2,
      },
    });
  });
}

export function initShowcaseLabel(section: HTMLElement) {
  const label = section.querySelector<HTMLElement>("[data-showcase='label']");
  const heading = section.querySelector<HTMLElement>("[data-showcase='heading']");

  if (label) {
    gsap.fromTo(label,
      { y: 14, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.7,
        scrollTrigger: { trigger: section, start: "top 80%", once: true },
      }
    );
  }

  if (heading) {
    gsap.fromTo(heading,
      { clipPath: "inset(0 0 100% 0)", y: 24 },
      {
        clipPath: "inset(0 0 0% 0)", y: 0, duration: 1.0, ease: "power4.out",
        scrollTrigger: { trigger: section, start: "top 75%", once: true },
        delay: 0.15,
      }
    );
  }
}
