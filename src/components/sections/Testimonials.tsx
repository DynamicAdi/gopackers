import { useEffect, useRef } from "react";
import { motion, prefersReducedMotion } from "@/lib/motion";
import { testimonials } from "@/data/stories";

export function Testimonials() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const { gsap } = motion();
    const root = section.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const groups = ["[data-slide]", "[data-photo]"].map((sel) =>
        gsap.utils.toArray<HTMLElement>(sel, root),
      );
      const slides = groups[0]!;
      groups.forEach((g) => {
        gsap.set(g, { autoAlpha: 0, yPercent: 8, filter: "blur(10px)" });
        gsap.set(g[0]!, { autoAlpha: 1, yPercent: 0, filter: "blur(0px)" });
      });

      slides.forEach((_slide, i) => {
        if (i === 0) return;
        const entering = groups.map((g) => g[i]!);
        const leaving = groups.map((g) => g[i - 1]!);
        gsap.to(entering, {
          autoAlpha: 1,
          yPercent: 0,
          filter: "blur(0px)",
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: () => `top+=${(i - 0.5) * window.innerHeight * 0.9} top`,
            end: () => `top+=${i * window.innerHeight * 0.9} top`,
            scrub: true,
          },
        });
        gsap.to(leaving, {
          autoAlpha: 0,
          yPercent: -8,
          filter: "blur(10px)",
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: () => `top+=${(i - 0.5) * window.innerHeight * 0.9} top`,
            end: () => `top+=${i * window.innerHeight * 0.9} top`,
            scrub: true,
          },
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={section}
      className="relative bg-ink text-ink-foreground"
      style={{ height: `${testimonials.length * 100}svh` }}
    >
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden px-6 md:px-14">
        <span className="meta absolute left-6 top-24 z-20 opacity-50 md:left-14">10 — Travellers</span>

        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 md:grid-cols-[0.9fr_1.1fr]">
          <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden md:max-w-none">
            {testimonials.map((t, i) => (
              <img
                key={t.index}
                data-photo
                src={t.image}
                alt=""
                aria-hidden
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
                style={i === 0 ? undefined : { opacity: 0 }}
              />
            ))}
          </div>

          <div className="relative min-h-[42svh]">
            {testimonials.map((t, i) => (
              <figure
                key={t.index}
                data-slide
                className="absolute inset-0 flex flex-col justify-center"
                style={i === 0 ? undefined : { opacity: 0 }}
              >
                <span className="meta opacity-50">Traveller / {t.index}</span>
                <blockquote className="mt-6 display-xl text-4xl leading-[1.05] md:text-8xl capitalize">
                  {t.quote.map((q) => (
                    <span key={q} className="block">
                      {q}
                    </span>
                  ))}
                </blockquote>
                <figcaption className="meta mt-10 opacity-70">
                  {t.name} — {t.detail}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
