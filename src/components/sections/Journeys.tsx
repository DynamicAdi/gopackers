import { useEffect, useRef, useState } from "react";
import { useHorizontalScroll } from "@/hooks/use-cinematic";
import { motion, prefersReducedMotion } from "@/lib/motion";
import { journeys } from "@/data/journeys";

export function Journeys() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  useHorizontalScroll(section, track);

  useEffect(() => {
    const { gsap } = motion();
    if (prefersReducedMotion()) return;
    const panels = gsap.utils.toArray<HTMLElement>("[data-journey]");
    panels.forEach((p) => {
      gsap.set(p.querySelector("img"), {
        scaleY: 0,
        transformOrigin: "center center",
      });
      gsap.set(p.querySelector("[data-content]"), {
        opacity: 0,
        y: 90,
        scaleY: 0.9,
        transformOrigin: "left bottom",
      });
      gsap.set(p.querySelectorAll("[data-line-item]"), { opacity: 0, y: 30 });
    });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const idx = Number((e.target as HTMLElement).dataset["index"]);
            setActive(idx);
            gsap.to(e.target.querySelector("img"), {
              scaleY: 1,
              duration: 1.6,
              ease: "expo.out",
            });
            gsap.to(e.target.querySelector("[data-content]"), {
              opacity: 1,
              y: 0,
              scaleY: 1,
              duration: 1.4,
              ease: "expo.out",
            });
            gsap.to(e.target.querySelectorAll("[data-line-item]"), {
              opacity: 1,
              y: 0,
              duration: 1,
              delay: 0.25,
              stagger: 0.08,
              ease: "power3.out",
            });
          } else {
            gsap.to(e.target.querySelector("img"), {
              scaleY: 0,
              duration: 0.8,
              ease: "power2.in",
            });
            gsap.to(e.target.querySelector("[data-content]"), {
              opacity: 0,
              y: 90,
              scaleY: 0.9,
              duration: 0.7,
              ease: "power2.in",
            });
            gsap.to(e.target.querySelectorAll("[data-line-item]"), {
              opacity: 0,
              y: 30,
              duration: 0.5,
            });
          }
        });
      },
      { threshold: 0.55 },
    );
    panels.forEach((p) => observer.observe(p));
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section
      id="journeys"
      ref={section}
      className="relative overflow-hidden bg-background text-foreground"
    >
      <div className="pointer-events-none absolute left-6 top-24 z-20 md:left-10 md:top-28">
        <span className="meta opacity-50">03 — Featured Journeys</span>
      </div>
      <div className="pointer-events-none absolute right-6 top-24 z-20 md:right-10 md:top-28">
        <span className="meta tabular-nums opacity-50">
          {String(active + 1).padStart(2, "0")} / {String(journeys.length).padStart(2, "0")}
        </span>
      </div>

      <div
        ref={track}
        className="no-scrollbar flex h-[100svh] w-max snap-x snap-mandatory overflow-x-auto md:overflow-visible"
      >
        {journeys.map((j, i) => (
          <article
            key={j.index}
            data-journey
            data-index={i}
            data-cursor="VIEW"
            className="relative flex h-[100svh] w-[92vw] shrink-0 snap-center flex-col justify-end overflow-hidden px-6 pb-16 md:w-[88vw] md:px-14 md:pb-20"
          >
            <div className="absolute inset-4 -z-10 overflow-hidden md:inset-8">
              <img
                src={j.image}
                alt={`${j.title.join(" ")} — ${j.route}`}
                width={1080}
                height={1440}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              {/* <div className="absolute inset-0 bg-[oklch(0.145_0.006_60)]/35" /> */}
            </div>

            <div data-content className="max-w-4xl text-ink-foreground">
              <span className="meta opacity-70">{j.index} / 06</span>
              <h3 className="display-lg mt-4">
                {j.title.map((t) => (
                  <span key={t} className="block">
                    {t}
                  </span>
                ))}
              </h3>
              <p className="mt-6 max-w-[40ch] font-serif text-xl opacity-80 md:text-2xl">{j.note}</p>
              <div className="mt-10 flex flex-wrap gap-x-14 gap-y-5 border-t border-white/20 pt-6">
                {[
                  ["Route", j.route],
                  ["Length", j.length],
                  ["Price", j.price],
                ].map(([k, v]) => (
                  <div key={k} data-line-item>
                    <span className="meta block opacity-60">{k}</span>
                    <span className="mt-2 block text-sm tracking-wide">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}