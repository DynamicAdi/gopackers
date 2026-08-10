import { useEffect, useRef } from "react";
import { Heading } from "@/components/cinematic/Heading";
import { motion, prefersReducedMotion } from "@/lib/motion";
import finalImage from "@/assets/final-cta.jpg";

export function FinalCta() {
  const section = useRef<HTMLElement>(null);
  const media = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const { gsap } = motion();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        media.current,
        { scale: 1.2 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: section.current, start: "top bottom", end: "bottom bottom", scrub: true },
        },
      );
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={section}
      className="grain relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-ink px-6 pb-10 pt-32 text-ink-foreground md:px-10"
    >
      <img
        ref={media}
        src={finalImage}
        alt="A traveller at the edge of a valley at blue hour"
        loading="lazy"
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-60"
      />

      <span className="meta opacity-60">Ready to go somewhere?</span>

      <div>
        <Heading mode="lines" className="display-xl" lines={["Your Next", "Story", "Starts Here."]} />
        <div className="mt-14 flex flex-wrap items-center gap-4">
          <button
            data-cursor="GO"
            onClick={() => document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" })}
            className="group flex items-center gap-4 bg-ink-foreground px-8 py-5 text-ink"
          >
            <span className="meta">Start your journey</span>
            <span className="transition-transform duration-500 group-hover:translate-x-2">→</span>
          </button>
          <button
            data-cursor="EXPLORE"
            onClick={() => document.querySelector("#world")?.scrollIntoView({ behavior: "smooth" })}
            className="meta border border-ink-foreground/40 px-8 py-5 transition-colors duration-500 hover:bg-ink-foreground/10"
          >
            Explore destinations
          </button>
        </div>
      </div>

      <footer className="meta mt-24 flex flex-wrap items-center justify-between gap-4 border-t border-ink-foreground/20 pt-6 opacity-60">
        <span>GoPackers — Travel / Journeys / 2026</span>
        <span>hello@gopackers.travel</span>
      </footer>
    </section>
  );
}