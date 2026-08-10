import { useEffect, useRef } from "react";
import { Heading } from "@/components/cinematic/Heading";
import { motion, prefersReducedMotion } from "@/lib/motion";

export function Manifesto() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const { gsap } = motion();
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.to("[data-drift]", {
        yPercent: -18,
        ease: "none",
        scrollTrigger: { trigger: section.current, scrub: true },
      });
      gsap.fromTo(
        section.current,
        { backgroundColor: "oklch(0.965 0.011 85)" },
        {
          backgroundColor: "oklch(0.918 0.014 84)",
          ease: "none",
          scrollTrigger: { trigger: section.current, start: "top 60%", end: "bottom top", scrub: true },
        },
      );
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={section} className="relative flex min-h-[130svh] items-center px-6 py-40 md:px-10">
      <div data-drift className="mx-auto w-full max-w-6xl">
        <span className="meta mb-16 block opacity-50">Chapter 01 — Why we go</span>
        <Heading
          mode="lines"
          className="display-serif"
          lines={["Travel isn't about", "collecting places."]}
        />
        <Heading
          mode="blur"
          className="display-serif mt-[14vh] md:ml-[22vw]"
          lines={["It's about", "collecting moments."]}
        />
      </div>
    </section>
  );
}