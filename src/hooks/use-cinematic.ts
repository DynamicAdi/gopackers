import { useEffect, useRef, type RefObject } from "react";
import { motion, EASE, EASE_SLOW, prefersReducedMotion, splitChars, splitWords } from "@/lib/motion";

/** Pinned vertical-scroll-driven horizontal track (desktop) with native swipe fallback. */
export function useHorizontalScroll(
  sectionRef: RefObject<HTMLElement | null>,
  trackRef: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    const { gsap } = motion();
    if (prefersReducedMotion()) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => "+=" + distance(),
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(track, { x: 0 });
      };
    });
    return () => mm.revert();
  }, [sectionRef, trackRef]);
}

type RevealMode = "lines" | "words" | "chars" | "clip" | "blur" | "scale";

/** Scroll-triggered split-text choreography with several distinct patterns. */
export function useSplitReveal(
  ref: RefObject<HTMLElement | null>,
  mode: RevealMode = "lines",
  opts: { delay?: number | undefined; start?: string | undefined } = {},
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const { gsap } = motion();
    const lines = Array.from(el.querySelectorAll<HTMLElement>("[data-line]"));
    const targets = lines.length ? lines : [el];

    if (prefersReducedMotion()) {
      gsap.set(targets, { opacity: 1, y: 0, clipPath: "none", filter: "none" });
      return;
    }

    const ctx = gsap.context(() => {
      const common = {
        scrollTrigger: {
          trigger: el,
          start: opts.start ?? "top 88%",
          toggleActions: "restart none none reverse",
        },
        delay: opts.delay ?? 0,
      };

      if (mode === "chars") {
        const chars = targets.flatMap((t) => splitChars(t));
        gsap.from(chars, {
          ...common,
          xPercent: 40,
          opacity: 0,
          duration: 1,
          ease: EASE,
          stagger: 0.014,
        });
      } else if (mode === "words") {
        const words = targets.flatMap((t) => splitWords(t));
        gsap.from(words, {
          ...common,
          yPercent: 110,
          duration: 1.1,
          ease: EASE_SLOW,
          stagger: 0.05,
        });
      } else if (mode === "clip") {
        gsap.from(targets, {
          ...common,
          clipPath: "inset(0 100% 0 0)",
          duration: 1.4,
          ease: EASE_SLOW,
          stagger: 0.12,
        });
      } else if (mode === "blur") {
        gsap.from(targets, {
          ...common,
          filter: "blur(14px)",
          opacity: 0,
          y: 24,
          duration: 1.3,
          ease: EASE,
          stagger: 0.1,
        });
      } else if (mode === "scale") {
        gsap.from(targets, {
          ...common,
          scale: 0.85,
          opacity: 0,
          transformOrigin: "left center",
          duration: 1.2,
          ease: EASE_SLOW,
          stagger: 0.09,
        });
      } else {
        gsap.from(targets, {
          ...common,
          yPercent: 110,
          duration: 1.2,
          ease: EASE_SLOW,
          stagger: 0.09,
        });
      }
    }, el);

    return () => ctx.revert();
  }, [ref, mode, opts.delay, opts.start]);
}

/** Slow parallax on media inside a container. */
export function useParallax(ref: RefObject<HTMLElement | null>, strength = 12) {
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const { gsap } = motion();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { yPercent: -strength },
        {
          yPercent: strength,
          ease: "none",
          scrollTrigger: { trigger: el.parentElement ?? el, scrub: true },
        },
      );
    });
    return () => ctx.revert();
  }, [ref, strength]);
}

/** Counts a number up when it enters the viewport. */
export function useCounter(ref: RefObject<HTMLElement | null>, value: number, decimals = 0) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const { gsap } = motion();
    if (prefersReducedMotion()) {
      el.textContent = value.toFixed(decimals);
      return;
    }
    const obj = { v: 0 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        v: value,
        duration: 2.2,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 90%", toggleActions: "restart none none reset" },
        onUpdate: () => {
          el.textContent =
            decimals > 0
              ? obj.v.toFixed(decimals)
              : Math.round(obj.v).toLocaleString("en-IN");
        },
      });
    }, el);
    return () => ctx.revert();
  }, [ref, value, decimals]);
}

export function useIsDesktop() {
  const ref = useRef(false);
  if (typeof window !== "undefined") {
    ref.current = window.matchMedia("(min-width: 768px) and (pointer: fine)").matches;
  }
  return ref.current;
}

/**
 * Replayable stagger reveal for a group of elements inside a container.
 * Plays every time the container enters, reverses when it leaves.
 */
export function useStaggerReveal(
  ref: RefObject<HTMLElement | null>,
  selector: string,
  vars: Record<string, unknown> = {},
  opts: { start?: string; stagger?: number } = {},
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const { gsap } = motion();
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(selector, el);
      if (!items.length) return;
      gsap.from(items, {
        opacity: 0,
        y: 40,
        scale: 0.94,
        duration: 1.1,
        ease: EASE_SLOW,
        stagger: opts.stagger ?? 0.1,
        ...vars,
        scrollTrigger: {
          trigger: el,
          start: opts.start ?? "top 85%",
          toggleActions: "restart none none reverse",
        },
      });
    }, el);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, selector]);
}