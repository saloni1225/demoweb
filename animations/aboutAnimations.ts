import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initAboutEntrance(section: HTMLElement) {
  const label = section.querySelector<HTMLElement>("[data-about='label']");
  const stats = section.querySelectorAll<HTMLElement>("[data-about='stat']");
  const lines = section.querySelectorAll<HTMLElement>("[data-about='line']");
  const divider = section.querySelector<HTMLElement>("[data-about='divider']");

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top 72%",
      once: true,
    },
  });

  if (label) {
    tl.fromTo(label,
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" },
      0
    );
  }

  if (divider) {
    tl.fromTo(divider,
      { scaleX: 0 },
      { scaleX: 1, duration: 1.1, ease: "power4.out", transformOrigin: "left" },
      0.1
    );
  }

  // Stats: each one clips up
  stats.forEach((stat, i) => {
    tl.fromTo(stat,
      { clipPath: "inset(0 0 100% 0)", y: 20 },
      { clipPath: "inset(0 0 0% 0)", y: 0, duration: 0.9, ease: "power4.out" },
      0.2 + i * 0.13
    );
  });

  // Text lines stagger
  lines.forEach((line, i) => {
    tl.fromTo(line,
      { y: 22, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.75, ease: "power3.out" },
      0.35 + i * 0.07
    );
  });

  return tl;
}

export function initStatCounters(section: HTMLElement) {
  const counters = section.querySelectorAll<HTMLElement>("[data-count]");

  counters.forEach((el) => {
    const target = parseInt(el.dataset.count || "0", 10);
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";

    ScrollTrigger.create({
      trigger: el,
      start: "top 80%",
      once: true,
      onEnter: () => {
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.6,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = prefix + Math.round(obj.val) + suffix;
          },
        });
      },
    });
  });
}
