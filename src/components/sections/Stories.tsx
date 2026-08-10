import { useRef } from "react";
import { useHorizontalScroll } from "@/hooks/use-cinematic";
import { stories } from "@/data/stories";

export function Stories() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useHorizontalScroll(section, track);

  return (
    <section id="stories" ref={section} className="relative overflow-hidden bg-secondary text-foreground">
      <div className="pointer-events-none absolute left-6 top-24 z-20 md:left-10">
        <span className="meta opacity-50">08 — Stories from the road</span>
      </div>

      <div
        ref={track}
        className="no-scrollbar flex h-[100svh] w-max snap-x snap-mandatory items-center overflow-x-auto md:overflow-visible"
      >
        {stories.map((s) => (
          <article
            key={s.index}
            data-cursor="READ"
            className="group flex h-[100svh] w-[88vw] shrink-0 snap-center flex-col justify-center gap-8 px-6 md:w-[58vw] md:px-12"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <img
                src={s.image}
                alt={s.title.join(" ")}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.05]"
              />
            </div>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="meta opacity-40">
                  {s.index} — {s.place} / {s.date}
                </span>
                <h3 className="display-lg mt-4 transition-transform duration-700 group-hover:translate-x-2">
                  {s.title.map((t) => (
                    <span key={t} className="block">
                      {t}
                    </span>
                  ))}
                </h3>
              </div>
              <p className="max-w-[32ch] text-sm leading-relaxed opacity-60">{s.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}