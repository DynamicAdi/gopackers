import { useEffect, useRef } from "react";
import { Heading } from "@/components/cinematic/Heading";
import { motion, prefersReducedMotion } from "@/lib/motion";
import { itinerary } from "@/data/journeys";

export function Itinerary() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const glide = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const { gsap } = motion();
    const root = section.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]", root);

      // Each card enters from, and exits toward, a different point around the
      // stage — no two cards travel the same line — instead of everything
      // sliding straight up from below.
      const entryPoints = [
        { x: -280, y: 70, rotation: -8 },
        { x: 280, y: 70, rotation: 8 },
        { x: -170, y: 190, rotation: -4 },
        { x: 170, y: 190, rotation: 4 },
        { x: 0, y: 220, rotation: 0 },
        { x: -90, y: -160, rotation: 5 },
        { x: 90, y: -160, rotation: -5 },
      ];
      const exitPoints = [
        { x: -150, y: -130, rotation: -6 },
        { x: 150, y: -130, rotation: 6 },
        { x: -70, y: -170, rotation: -3 },
        { x: 70, y: -170, rotation: 3 },
        { x: 0, y: -190, rotation: 0 },
      ];

      const origins = cards.map(() => gsap.utils.random(entryPoints)) as any;
      const exits = cards.map(() => gsap.utils.random(exitPoints)) as any;

      cards.forEach((card, i) => {
        gsap.set(card, {
          x: origins[i].x,
          y: origins[i].y,
          rotation: origins[i].rotation,
          opacity: 0,
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: () => "+=" + cards.length * 90 + "%",
          pin: stage.current,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            // A slow, continuous side-to-side + tilt drift on a wrapper
            // separate from the pinned element itself, so the whole stack
            // gently glides as you scroll, like paper settling on water.
            const sway = Math.sin(self.progress * Math.PI * cards.length) * 18;
            const tilt = Math.sin(self.progress * Math.PI * cards.length * 0.5) * 1.4;
            gsap.set(glide.current, { x: sway, rotation: tilt });
          },
        },
      });

      cards.forEach((card, i) => {
        tl.to(
          card,
          { x: 0, y: 0, rotation: 0, opacity: 1, ease: "sine.out", duration: 1.1 },
          i * 0.9,
        );
        if (i < cards.length - 1) {
          tl.to(
            card,
            {
              x: exits[i].x,
              y: exits[i].y,
              rotation: exits[i].rotation,
              opacity: 0,
              ease: "sine.in",
              duration: 0.9,
            },
            i * 0.9 + 1,
          );
        }
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <div className="bg-background px-6 pb-10 pt-32 md:px-10 md:pt-44">
        <span className="meta opacity-50">06 — Itinerary as cinema</span>
        <Heading
          mode="scale"
          className="display-lg mt-6 max-w-[16ch]"
          lines={["Eight Days,", "Frame By Frame."]}
        />
      </div>

      <section ref={section} className="relative bg-background">
        <div
          ref={stage}
          className="relative flex h-[100svh] items-center justify-center overflow-hidden px-6 md:px-10"
        >
          <div ref={glide} className="relative flex h-full w-full items-center justify-center">
            {itinerary.map((day, i) => (
              <article key={day.day} data-card className="absolute w-full max-w-5xl">
                <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.05fr_1fr] md:items-center md:gap-20">
                  <div className="relative aspect-[4/3] w-full overflow-hidden md:aspect-[4/5]">
                    <img
                      src={day.image}
                      alt={day.title.join(" ")}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <span className="meta opacity-40">
                      {day.day} — {String(i + 1).padStart(2, "0")} / {String(itinerary.length).padStart(2, "0")}
                    </span>
                    <h3 className="mt-6 font-serif text-6xl leading-[0.98] md:text-7xl">
                      {day.title.map((t) => (
                        <span key={t} className="block">
                          {t}
                        </span>
                      ))}
                    </h3>
                    <p className="mt-8 max-w-[38ch] text-base leading-relaxed opacity-60 md:text-lg">
                      {day.text}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}