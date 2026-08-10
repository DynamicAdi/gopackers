import { useEffect, useRef, useState } from "react";
import { Heading } from "@/components/cinematic/Heading";
import { motion, prefersReducedMotion } from "@/lib/motion";
import { destinations, months } from "@/data/destinations";
import hero from "@/assets/hero.jpg";

export function Hero({ ready }: { ready: boolean }) {
  const section = useRef<HTMLElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const [where, setWhere] = useState("");
  const [when, setWhen] = useState("");
  const [who, setWho] = useState(2);

  useEffect(() => {
    if (!ready) return;
    const { gsap } = motion();
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        media.current,
        { scale: 1.18, filter: "brightness(0.55)" },
        { scale: 1.02, filter: "brightness(0.78)", duration: 3.2, ease: "expo.out" },
      );
      gsap.to(media.current, {
        yPercent: 18,
        scale: 1.12,
        ease: "none",
        scrollTrigger: { trigger: section.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to("[data-hero-copy]", {
        yPercent: -60,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: section.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.from("[data-hero-search]", {
        y: 40,
        opacity: 0,
        duration: 1.4,
        delay: 0.9,
        ease: "expo.out",
      });
    }, section);
    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      ref={section}
      className="grain relative flex h-[100svh] flex-col justify-between overflow-hidden bg-ink px-6 pb-8 pt-24 text-ink-foreground md:px-10 md:pb-10"
    >
      <div ref={media} className="absolute inset-0 z-0">
        <img
          src={hero}
          alt="A single vehicle on a winding Himalayan road at golden hour"
          width={1920}
          height={1088}
          fetchPriority="high"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[oklch(0.145_0.006_60)]/45" />
      </div>

      <div className="meta relative z-10 flex justify-between opacity-70">
        <span>Travel / Journeys / 2026</span>
        <span className="hidden md:block">32°N — 77°E</span>
      </div>

      {ready && (
        <div data-hero-copy className="relative z-10 w-full">
          <Heading
            as="h1"
            mode="lines"
            className="display-xl w-full [text-wrap:balance]"
            lines={["The World Is Bigger", "Than Your Routine."]}
          />
          <p className="mt-8 max-w-[46ch] font-serif text-xl opacity-70 md:text-2xl">
            GoPackers is not selling trips. We are making stories worth remembering.
          </p>
        </div>
      )}

      <div className="relative z-10 flex flex-col gap-8">
        <form
          data-hero-search
          onSubmit={(e) => {
            e.preventDefault();
            document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="grid w-full max-w-3xl grid-cols-1 gap-px overflow-hidden rounded-3xl border border-ink-foreground/20 bg-ink-foreground/10 backdrop-blur-md sm:grid-cols-[1.2fr_1fr_0.9fr_auto] sm:rounded-full"
        >
          <label className="min-w-0 bg-ink/40 px-6 py-4 text-left">
            <span className="meta block opacity-50">Where</span>
            <select
              value={where}
              onChange={(e) => setWhere(e.target.value)}
              className="mt-1 w-full appearance-none truncate bg-transparent text-sm tracking-wide outline-none"
            >
              <option value="">Anywhere</option>
              {destinations.map((d) => (
                <option key={d.id} value={d.name} className="text-foreground">
                  {d.name}
                </option>
              ))}
            </select>
          </label>
          <label className="min-w-0 bg-ink/40 px-6 py-4 text-left">
            <span className="meta block opacity-50">When</span>
            <select
              value={when}
              onChange={(e) => setWhen(e.target.value)}
              className="mt-1 w-full appearance-none truncate bg-transparent text-sm tracking-wide outline-none"
            >
              <option value="">Any month</option>
              {months.map((m) => (
                <option key={m} value={m} className="text-foreground">
                  {m}
                </option>
              ))}
            </select>
          </label>
          <div className="flex min-w-0 items-center justify-between gap-3 bg-ink/40 px-6 py-4">
            <span>
              <span className="meta block opacity-50">Who</span>
              <span className="mt-1 block whitespace-nowrap text-sm tabular-nums tracking-wide">
                {who} {who === 1 ? "traveller" : "travellers"}
              </span>
            </span>
            <span className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Remove traveller"
                onClick={() => setWho((n) => Math.max(1, n - 1))}
                className="h-7 w-7 rounded-full border border-ink-foreground/30 text-sm leading-none opacity-70 hover:opacity-100"
              >
                −
              </button>
              <button
                type="button"
                aria-label="Add traveller"
                onClick={() => setWho((n) => Math.min(12, n + 1))}
                className="h-7 w-7 rounded-full border border-ink-foreground/30 text-sm leading-none opacity-70 hover:opacity-100"
              >
                +
              </button>
            </span>
          </div>
          <button
            type="submit"
            data-cursor="GO"
            className="meta flex items-center justify-center gap-3 bg-accent px-8 py-5 text-ink transition-opacity duration-500 hover:opacity-85 sm:px-10"
          >
            Search
          </button>
        </form>

        <div className="flex items-end justify-between gap-8">
          <span className="meta opacity-60">Curated journeys across India</span>
          <span className="meta flex items-center gap-3 opacity-80">
            Scroll to enter
            <span className="relative block h-10 w-px overflow-hidden bg-ink-foreground/30">
              <span className="absolute inset-x-0 top-0 h-4 animate-[slide-in-right_1.8s_ease-in-out_infinite] bg-ink-foreground" />
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}