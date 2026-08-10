import { useEffect, useRef, useState } from "react";
import { useHorizontalScroll } from "@/hooks/use-cinematic";
import { motion, prefersReducedMotion, splitWords } from "@/lib/motion";
import { destinations } from "@/data/destinations";

export function WorldHorizontal() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  useHorizontalScroll(section, track);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const { gsap } = motion();
    const root = section.current;
    if (!root) return;
    const panels = gsap.utils.toArray<HTMLElement>("[data-panel]", root);
    const splits = new Map<HTMLElement, HTMLElement[]>();
    panels.forEach((p, i) => {
      const heading = p.querySelector<HTMLElement>("[data-split]");
      if (heading) splits.set(p, splitWords(heading));
      // Alternate the scale origin per panel — even panels open from the
      // top edge, odd panels open from the bottom — instead of every image
      // scaling from a fixed center point.
      const origin = i % 2 === 0 ? "top" : "bottom";
      gsap.set(p.querySelector("img"), { scale: 0, transformOrigin: origin });
      const words = splits.get(p);
      if (words) gsap.set(words, { yPercent: 110, opacity: 0 });
      gsap.set(p.querySelectorAll("[data-fade]"), { y: 26, opacity: 0 });
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const el = e.target as HTMLElement;
          const words = splits.get(el) ?? [];
          if (e.isIntersecting) {
            setActive(Number(el.dataset["index"]));
            gsap.to(el.querySelector("img"), { scale: 1, duration: 1.8, ease: "power3.out" });
            gsap.to(words, {
              delay: 0.4,
              yPercent: 0,
              opacity: 1,
              duration: 1.1,
              ease: "expo.out",
              stagger: 0.06,
            });
            gsap.to(el.querySelectorAll("[data-fade]"), {
              y: 0,
              opacity: 1,
              duration: 1,
              delay: 0.1,
              ease: "power3.out",
              stagger: 0.7,
            });
          } else {
            gsap.to(el.querySelector("img"), { scale: 0, duration: 1.2, ease: "power3.in" });
            gsap.to(words, { yPercent: 110, opacity: 0, duration: 1, delay: 0.6, ease: "power2.in" });
            gsap.to(el.querySelectorAll("[data-fade]"), { y: 26, opacity: 0, duration: 0.5 });
          }
        });
      },
      { threshold: 0.5 },
    );
    panels.forEach((p) => io.observe(p));
    return () => io.disconnect();
  }, []);

  return (
    <section id="world" ref={section} className="relative overflow-hidden bg-ink text-ink-foreground">
      <div className="pointer-events-none absolute left-6 top-24 z-20 md:left-10 md:top-28">
        <span className="meta opacity-50">01 — The World</span>
      </div>
      <div className="pointer-events-none absolute bottom-8 left-6 z-20 md:left-10">
        <span className="display-lg block tabular-nums opacity-15">
          {String(active + 1).padStart(2, "0")}
        </span>
      </div>

      <div
        ref={track}
        className="no-scrollbar flex h-[100svh] w-max snap-x snap-mandatory items-center gap-0 overflow-x-auto md:overflow-visible"
      >
        {destinations.map((d, i) => (
          <article
            key={d.id}
            data-panel
            data-index={i}
            data-cursor="EXPLORE"
            onMouseEnter={() => setActive(i)}
            className="group relative flex h-[100svh] w-[86vw] shrink-0 snap-center items-end px-6 pb-24 md:w-[62vw] md:px-12"
          >
            <div className="absolute inset-y-[14vh] right-6 w-[46%] overflow-hidden md:right-12 md:w-[48%]">
              <img
                src={d.image}
                alt={`${d.name} — ${d.tagline}`}
                width={1080}
                height={1440}
                loading="lazy"
                className="h-full w-full object-cover will-change-transform"
              />
            </div>

            <div className="relative z-10 max-w-[62%]">
              <span data-fade className="meta block opacity-50">
                {String(i + 1).padStart(2, "0")} / {String(destinations.length).padStart(2, "0")}
              </span>
              <h3 data-split className="display-xl mt-4 mix-blend-difference">
                {d.name}
              </h3>
              <p data-fade className="mt-4 max-w-[28ch] font-serif text-xl opacity-70 md:text-2xl">
                {d.tagline}
              </p>
              <dl data-fade className="mt-10 flex flex-wrap gap-x-12 gap-y-4">
                {[
                  ["Duration", d.duration],
                  ["Season", d.season],
                  ["From", `₹${d.from.toLocaleString("en-IN")}`],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="meta opacity-40">{k}</dt>
                    <dd className="mt-2 text-sm tracking-wide">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>
        ))}

        <div className="flex h-[100svh] w-[70vw] shrink-0 items-center px-12">
          <p className="font-serif text-3xl leading-tight opacity-60 md:text-5xl">
            Six places.
            <br />
            One hundred and twenty ways
            <br />
            to see them.
          </p>
        </div>
      </div>
    </section>
  );
}