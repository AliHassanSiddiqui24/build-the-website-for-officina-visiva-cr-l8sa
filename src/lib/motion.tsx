import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

/**
 * Mounts the global motion engine:
 *  - Lenis: premium-feeling smooth scroll (drives the whole page).
 *  - GSAP ScrollTrigger: scrubbed animations tied to scroll progress.
 *  - RAF bridge: Lenis drives ScrollTrigger so pinned sections stay in
 *    sync with the smooth-scrolled scrollTop, not the browser's native one.
 *
 * Mount once at the app root. Returns cleanup that restores native scroll.
 */
export function useLenisScroll(options?: { duration?: number; smoothWheel?: boolean }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: options?.duration ?? 1.1,
      smoothWheel: options?.smoothWheel ?? true,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    lenisRef.current = lenis;

    // Bridge Lenis → ScrollTrigger so pinned/scrubbed sections track the
    // smooth-scrolled position, not the native scrollTop.
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time: number) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [options?.duration, options?.smoothWheel]);

  return lenisRef;
}

/**
 * Reveal the target element's text word-by-word on scroll into view.
 * Uses split-type + GSAP — works with any element containing plain text.
 */
export function useSplitTextReveal(selector: string, opts?: { stagger?: number; y?: number }) {
  useEffect(() => {
    const el = document.querySelector(selector) as HTMLElement | null;
    if (!el) return;
    const split = new SplitType(el, { types: "words" });
    if (!split.words) return;

    const anim = gsap.from(split.words, {
      y: opts?.y ?? 24,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      stagger: opts?.stagger ?? 0.04,
      scrollTrigger: { trigger: el, start: "top 80%", once: true },
    });

    return () => {
      anim.kill();
      split.revert();
    };
  }, [selector, opts?.stagger, opts?.y]);
}

/** Pinned, scrubbed scroll — the classic awwwards cinematic effect. */
export function usePinnedScrub(containerSelector: string, animate: (tl: gsap.core.Timeline) => void) {
  useEffect(() => {
    const el = document.querySelector(containerSelector) as HTMLElement | null;
    if (!el) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "+=100%",
          pin: true,
          scrub: 1,
        },
      });
      animate(tl);
    }, el);

    return () => ctx.revert();
  }, [containerSelector, animate]);
}
