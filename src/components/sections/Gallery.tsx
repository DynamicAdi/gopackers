import { useEffect, useRef, useState } from "react";
import { motion, prefersReducedMotion } from "@/lib/motion";
import { galleryImages } from "@/data/stories";

export function Gallery() {
  const section = useRef<HTMLElement>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const { gsap } = motion();
    const root = section.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-frame]", root).forEach((el) => {
        const depth = Number(el.dataset["depth"] ?? 0);
        gsap.fromTo(
          el,
          { yPercent: depth * 7 },
          {
            yPercent: depth * -7,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
        const img = el.querySelector("img");
        gsap.fromTo(
          el,
          { clipPath: "inset(14% 14% 14% 14%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 90%", end: "top 40%", scrub: true },
          },
        );
        gsap.fromTo(
          img,
          { scale: 1.35 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 95%", end: "top 35%", scrub: true },
          },
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="gallery"
      ref={section}
      className="relative overflow-hidden bg-ink px-6 py-32 text-ink-foreground md:px-10 md:py-44"
    >
      <div className="mb-16 flex items-end justify-between gap-8">
        <span className="meta opacity-50">07 — Frames</span>
        <span className="meta max-w-[24ch] text-right opacity-40">
          Scroll slowly. Every frame was taken on a journey we still run.
        </span>
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-12">
        {galleryImages.map((img, i) => {
          const span = img.size === "wide" ? "md:col-span-7" : "md:col-span-5";
          const offset = i % 2 ? "md:col-start-6 md:mt-24" : "md:col-start-1";
          return (
            <figure
              key={i}
              data-frame
              data-depth={(i % 3) + 1}
              data-cursor="VIEW"
              onClick={() => setLightbox(i)}
              className={`group relative overflow-hidden ${span} ${offset}`}
            >
              <div
                className={
                  "w-full overflow-hidden " + (img.size === "wide" ? "aspect-[16/10]" : "aspect-[3/4]")
                }
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="h-full w-full object-cover will-change-transform"
                />
              </div>
              <figcaption className="meta mt-4 flex items-center justify-between opacity-40 transition-opacity duration-500 group-hover:opacity-80">
                <span>{String(i + 1).padStart(2, "0")}</span>
                <span className="truncate pl-6">{img.alt}</span>
              </figcaption>
            </figure>
          );
        })}
      </div>

      {lightbox !== null && (
        <div
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[950] flex animate-fade-in items-center justify-center bg-ink/95 p-6"
        >
          <img
            src={galleryImages[lightbox]!.src}
            alt={galleryImages[lightbox]!.alt}
            className="max-h-[86vh] max-w-full object-contain"
          />
          <button className="meta absolute right-8 top-8 opacity-70">Close</button>
        </div>
      )}
    </section>
  );
}
