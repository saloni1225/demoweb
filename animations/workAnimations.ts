import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initWorkRows(section: HTMLElement) {
  const rows = section.querySelectorAll<HTMLElement>("[data-work-row]");

  rows.forEach((row, i) => {
    const num = row.querySelector<HTMLElement>("[data-work='num']");
    const title = row.querySelector<HTMLElement>("[data-work='title']");
    const tags = row.querySelector<HTMLElement>("[data-work='tags']");
    const line = row.querySelector<HTMLElement>("[data-work='line']");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: row,
        start: "top 82%",
        once: true,
      },
    });

    if (line) {
      tl.fromTo(line,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.9, ease: "power4.out", transformOrigin: "left" },
        0
      );
    }
    if (num) {
      tl.fromTo(num,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
        0.1 + i * 0.04
      );
    }
    if (title) {
      tl.fromTo(title,
        { clipPath: "inset(0 0 100% 0)", y: 20 },
        { clipPath: "inset(0 0 0% 0)", y: 0, duration: 0.85, ease: "power4.out" },
        0.15 + i * 0.04
      );
    }
    if (tags) {
      tl.fromTo(tags,
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
        0.3 + i * 0.04
      );
    }
  });
}
