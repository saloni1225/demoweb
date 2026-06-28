import { gsap } from "gsap";

/**
 * Cleans up `will-change` on elements after a GSAP animation completes.
 * Keeps GPU memory from being held by completed animations.
 */
export function cleanWillChange(targets: gsap.TweenTarget) {
  gsap.set(targets, { willChange: "auto", clearProps: "willChange" });
}

/**
 * Wraps a gsap.timeline and automatically cleans will-change on all
 * animated targets when the timeline completes.
 */
export function makeTimeline(
  targets: Element[],
  vars?: gsap.TimelineVars
): gsap.core.Timeline {
  return gsap.timeline({
    ...vars,
    onComplete(...args) {
      cleanWillChange(targets);
      vars?.onComplete?.(...args);
    },
  });
}
