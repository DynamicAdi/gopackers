import { useEffect, useRef, useState } from "react";
import { motion } from "@/lib/motion";
import { cn } from "@/lib/utils";

const links = [
  { label: "Destinations", href: "#world" },
  { label: "Journeys", href: "#journeys" },
  { label: "Stories", href: "#stories" },
  { label: "Gallery", href: "#gallery" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    const { gsap } = motion();
    const items = el.querySelectorAll("[data-menu-item]");
    if (open) {
      gsap
        .timeline()
        .set(el, { display: "flex" })
        .fromTo(
          el,
          { clipPath: "inset(0 0 100% 0)" },
          { clipPath: "inset(0 0 0% 0)", duration: 0.8, ease: "expo.inOut" },
        )
        .from(items, { yPercent: 120, duration: 0.7, ease: "expo.out", stagger: 0.06 }, "-=0.35");
    } else {
      gsap.to(el, {
        clipPath: "inset(0 0 100% 0)",
        duration: 0.6,
        ease: "expo.inOut",
        onComplete: () => gsap.set(el, { display: "none" }),
      });
    }
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[900] mix-blend-difference transition-[padding] duration-700",
          scrolled ? "py-4" : "py-7",
        )}
      >
        <div className="flex items-center justify-between px-6 md:px-10">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            data-cursor="TOP"
            className={cn(
              "font-semibold uppercase tracking-[-0.03em] text-white transition-all duration-700",
              scrolled ? "text-base" : "text-xl md:text-2xl",
            )}
          >
            Go Packers
          </button>

          <nav className="hidden items-center gap-9 md:flex">
            {links.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                data-cursor="GO"
                className="meta group relative text-white/80 transition-colors hover:text-white"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-white transition-all duration-500 group-hover:w-full" />
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button
              onClick={() => go("#booking")}
              data-cursor="GO"
              className="meta hidden border border-white/40 px-5 py-2.5 text-white transition-colors duration-500 hover:bg-white hover:text-black md:block"
            >
              Book
            </button>
            <button
              onClick={() => setOpen((v) => !v)}
              className="meta text-white md:hidden"
              aria-expanded={open}
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      <div
        ref={panel}
        className="fixed inset-0 z-[880] hidden flex-col justify-end bg-ink px-6 pb-16 pt-28 text-ink-foreground md:hidden"
        style={{ display: "none" }}
      >
        <div className="flex flex-col gap-3">
          {links.map((l, i) => (
            <span key={l.href} className="line-mask">
              <button
                data-menu-item
                onClick={() => go(l.href)}
                className="display-lg block text-left"
              >
                <span className="meta mr-4 align-super opacity-40">0{i + 1}</span>
                {l.label}
              </button>
            </span>
          ))}
          <span className="line-mask mt-6">
            <button
              data-menu-item
              onClick={() => go("#booking")}
              className="meta block border border-ink-foreground/40 px-6 py-4"
            >
              Reserve a journey →
            </button>
          </span>
        </div>
      </div>
    </>
  );
}