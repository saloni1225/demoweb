import { gsap } from "gsap";

export interface HeroRefs {
  eyebrow: HTMLElement | null;
  line1: HTMLElement | null;
  line2: HTMLElement | null;
  line3: HTMLElement | null;
  descriptor: HTMLElement | null;
  scrollHint: HTMLElement | null;
  counterLabel: HTMLElement | null;
  counterNum: HTMLElement | null;
  shards: NodeListOf<Element> | null;
}

export function runHeroEntrance(refs: HeroRefs, delay = 0): gsap.core.Timeline {
  const tl = gsap.timeline({ defaults: { ease: "power4.out" }, delay });

  // Eyebrow
  if (refs.eyebrow) {
    tl.fromTo(
      refs.eyebrow,
      { y: 14, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8 },
      0.4
    );
  }

  // Title lines — clip-path wipe from bottom
  const lines = [refs.line1, refs.line2, refs.line3].filter(Boolean);
  lines.forEach((line, i) => {
    tl.fromTo(
      line!,
      { clipPath: "inset(0 0 100% 0)", y: 30 },
      { clipPath: "inset(0 0 0% 0)", y: 0, duration: 1.1, ease: "power4.out" },
      0.55 + i * 0.14
    );
  });

  // Descriptor
  if (refs.descriptor) {
    tl.fromTo(
      refs.descriptor,
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9 },
      1.1
    );
  }

  // Scroll hint
  if (refs.scrollHint) {
    tl.fromTo(
      refs.scrollHint,
      { y: 10, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7 },
      1.4
    );
  }

  // Counter
  if (refs.counterLabel && refs.counterNum) {
    tl.fromTo(
      [refs.counterLabel, refs.counterNum],
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.08 },
      1.2
    );
  }

  // Shards
  if (refs.shards) {
    tl.fromTo(
      refs.shards,
      { opacity: 0, scale: 0.7 },
      { opacity: 1, scale: 1, duration: 1.4, stagger: 0.08, ease: "power3.out" },
      0.3
    );
  }

  return tl;
}

export function initMouseParallax(container: HTMLElement) {
  const shards = container.querySelectorAll<HTMLElement>("[data-depth]");

  const onMove = (e: MouseEvent) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx;
    const dy = (e.clientY - cy) / cy;

    shards.forEach((shard) => {
      const depth = parseFloat(shard.dataset.depth || "0");
      gsap.to(shard, {
        x: dx * depth * 38,
        y: dy * depth * 28,
        duration: 0.9,
        ease: "power2.out",
      });
    });
  };

  container.addEventListener("mousemove", onMove);
  return () => container.removeEventListener("mousemove", onMove);
}

export function initScrollingLine(lineEl: HTMLElement) {
  gsap.to(lineEl, {
    y: "+=14",
    repeat: -1,
    yoyo: true,
    duration: 1.4,
    ease: "sine.inOut",
  });
}
