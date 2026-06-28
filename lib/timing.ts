/**
 * Central timing constants so PageIntro, Nav, and Hero
 * all coordinate from a single source of truth.
 *
 * Sequence:
 *   0.0s  Intro starts
 *   1.6s  Counter reaches 100
 *   1.9s  Overlay begins lifting
 *   2.8s  Overlay fully gone  (INTRO_DONE)
 *   2.9s  Nav fades in        (NAV_ENTER = INTRO_DONE + 0.1)
 *   3.0s  Hero begins         (HERO_ENTER = INTRO_DONE + 0.2)
 */

export const INTRO_DONE  = 2.8;
export const NAV_ENTER   = INTRO_DONE + 0.1;
export const HERO_ENTER  = INTRO_DONE + 0.2;
