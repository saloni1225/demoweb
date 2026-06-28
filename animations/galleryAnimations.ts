import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initGalleryEntrance(section: HTMLElement) {
  const label   = section.querySelector<HTMLElement>("[data-gallery='label']");
  const heading = section.querySelector<HTMLElement>("[data-gallery='heading']");

  const tl = gsap.timeline({
    scrollTrigger: { trigger: section, start: "top 75%", once: true },
  });

  if (label)   tl.fromTo(label,   { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0);
  if (heading) tl.fromTo(heading, { clipPath: "inset(0 0 100% 0)", y: 20 }, { clipPath: "inset(0 0 0% 0)", y: 0, duration: 1.0, ease: "power4.out" }, 0.12);
}

export function initGalleryItems(section: HTMLElement) {
  const items = section.querySelectorAll<HTMLElement>("[data-gallery-item]");

  items.forEach((item, i) => {
    const img  = item.querySelector<HTMLElement>("[data-gi-img]");
    const meta = item.querySelector<HTMLElement>("[data-gi-meta]");

    // Staggered clip-path reveal
    gsap.fromTo(
      item,
      { clipPath: "inset(0 0 100% 0)" },
      {
        clipPath: "inset(0 0 0% 0)",
        duration: 1.1,
        ease: "power4.inOut",
        delay: i * 0.1,
        scrollTrigger: { trigger: item, start: "top 82%", once: true },
      }
    );

    // Inner image counter-scale
    if (img) {
      gsap.fromTo(
        img,
        { scale: 1.15 },
        {
          scale: 1,
          duration: 1.4,
          ease: "power3.out",
          delay: i * 0.1,
          scrollTrigger: { trigger: item, start: "top 82%", once: true },
        }
      );

      // Subtle scroll parallax on each image
      gsap.to(img, {
        y: "-7%",
        ease: "none",
        scrollTrigger: {
          trigger: item,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    }

    // Meta slides up on hover
    if (meta) {
      item.addEventListener("mouseenter", () => {
        gsap.to(meta, { y: 0, opacity: 1, duration: 0.38, ease: "power3.out" });
      });
      item.addEventListener("mouseleave", () => {
        gsap.to(meta, { y: 12, opacity: 0, duration: 0.28, ease: "power2.in" });
      });
    }
  });
}
