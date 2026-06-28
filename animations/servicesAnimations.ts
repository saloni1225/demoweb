import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initHorizontalScroll(
  pinWrap: HTMLElement,
  track: HTMLElement
): ScrollTrigger {
  const totalWidth = track.scrollWidth - window.innerWidth;

  const st = ScrollTrigger.create({
    trigger: pinWrap,
    start: "top top",
    end: () => `+=${totalWidth + window.innerHeight * 0.5}`,
    pin: true,
    anticipatePin: 1,
    scrub: 1.1,
    onUpdate: (self) => {
      gsap.set(track, { x: -totalWidth * self.progress });
    },
  });

  return st;
}

export function initServicesEntrance(section: HTMLElement) {
  const label = section.querySelector<HTMLElement>("[data-services='label']");
  const intro = section.querySelector<HTMLElement>("[data-services='intro']");

  if (label) {
    gsap.fromTo(label,
      { y: 14, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.7,
        scrollTrigger: { trigger: section, start: "top 80%", once: true },
      }
    );
  }
  if (intro) {
    gsap.fromTo(intro,
      { clipPath: "inset(0 0 100% 0)", y: 18 },
      {
        clipPath: "inset(0 0 0% 0)", y: 0, duration: 1.0, ease: "power4.out",
        scrollTrigger: { trigger: section, start: "top 75%", once: true },
        delay: 0.12,
      }
    );
  }
}
