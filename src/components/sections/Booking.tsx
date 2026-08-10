import { useEffect, useRef, useState } from "react";
import { Heading } from "@/components/cinematic/Heading";
import { destinations } from "@/data/destinations";
import { motion } from "@/lib/motion";
import { toast } from "sonner";

const styles = ["Private", "Small Group", "Expedition"] as const;
const dates = ["12 Oct 2026", "04 Nov 2026", "19 Dec 2026", "22 Jan 2027"];

export function Booking() {
  const [destination, setDestination] = useState(destinations[2]!);
  const [dateIndex, setDateIndex] = useState(0);
  const [travellers, setTravellers] = useState(2);
  const [style, setStyle] = useState<(typeof styles)[number]>("Private");
  const totalRef = useRef<HTMLSpanElement>(null);
  const cta = useRef<HTMLButtonElement>(null);

  const multiplier = style === "Private" ? 1.35 : style === "Expedition" ? 1.15 : 1;
  const total = Math.round(destination.from * travellers * multiplier);

  useEffect(() => {
    const el = totalRef.current;
    if (!el) return;
    const { gsap } = motion();
    const obj = { v: Number(el.dataset["value"] ?? 0) };
    const tween = gsap.to(obj, {
      v: total,
      duration: 0.8,
      ease: "power2.out",
      onUpdate: () => {
        el.textContent = `₹${Math.round(obj.v).toLocaleString("en-IN")}`;
      },
      onComplete: () => {
        el.dataset["value"] = String(total);
      },
    });
    return () => {
      tween.kill();
    };
  }, [total]);

  useEffect(() => {
    const el = cta.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    const { gsap } = motion();
    const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * 0.35);
      yTo((e.clientY - (r.top + r.height / 2)) * 0.5);
    };
    const reset = () => {
      xTo(0);
      yTo(0);
    };
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", reset);
    return () => {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", reset);
    };
  }, []);

  return (
    <section id="booking" className="grain bg-ink px-6 py-32 text-ink-foreground md:px-10 md:py-44">
      <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <span className="meta opacity-50">05 — Your Journey</span>
          <Heading
            mode="clip"
            className="display-lg mt-6 break-words hyphens-none"
            lines={["Reserve", "The Story."]}
          />
          <p className="mt-8 max-w-[34ch] font-serif text-2xl opacity-60">
            No instant checkout. A traveller from our team writes back within a day.
          </p>
        </div>

        <div className="md:col-span-7">
          <div className="border-t border-ink-foreground/20">
            <Row label="Destination">
              <div className="flex flex-wrap gap-x-8 gap-y-2">
                {destinations.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setDestination(d)}
                    className={
                      "text-2xl tracking-tight transition-opacity duration-500 md:text-3xl " +
                      (destination.id === d.id ? "opacity-100" : "opacity-30 hover:opacity-70")
                    }
                  >
                    {d.name}
                  </button>
                ))}
              </div>
            </Row>

            <Row label="Date">
              <div className="flex items-center gap-6">
                <button
                  className="meta opacity-50 hover:opacity-100"
                  onClick={() => setDateIndex((i) => (i - 1 + dates.length) % dates.length)}
                >
                  ←
                </button>
                <span className="text-2xl tracking-tight md:text-3xl">{dates[dateIndex]}</span>
                <button
                  className="meta opacity-50 hover:opacity-100"
                  onClick={() => setDateIndex((i) => (i + 1) % dates.length)}
                >
                  →
                </button>
              </div>
            </Row>

            <Row label="Travellers">
              <div className="flex items-center gap-8">
                <button
                  className="text-2xl opacity-50 hover:opacity-100"
                  onClick={() => setTravellers((n) => Math.max(1, n - 1))}
                  aria-label="Remove traveller"
                >
                  −
                </button>
                <span className="text-2xl tabular-nums md:text-3xl">
                  {String(travellers).padStart(2, "0")}
                </span>
                <button
                  className="text-2xl opacity-50 hover:opacity-100"
                  onClick={() => setTravellers((n) => Math.min(12, n + 1))}
                  aria-label="Add traveller"
                >
                  +
                </button>
              </div>
            </Row>

            <Row label="Travel style">
              <div className="flex flex-wrap gap-x-8">
                {styles.map((s) => (
                  <button
                    key={s}
                    onClick={() => setStyle(s)}
                    className={
                      "text-2xl tracking-tight transition-opacity duration-500 md:text-3xl " +
                      (style === s ? "opacity-100" : "opacity-30 hover:opacity-70")
                    }
                  >
                    {s}
                  </button>
                ))}
              </div>
            </Row>

            <Row label="Total">
              <span ref={totalRef} data-value="0" className="display-lg tabular-nums">
                ₹0
              </span>
            </Row>
          </div>

          <button
            ref={cta}
            data-cursor="GO"
            onClick={() =>
              toast("Journey held", {
                description: `${destination.name} · ${dates[dateIndex]} · ${travellers} travellers`,
              })
            }
            className="group mt-14 flex items-center gap-5 border border-ink-foreground/40 px-10 py-6 transition-colors duration-500 hover:bg-ink-foreground hover:text-ink"
          >
            <span className="meta">Reserve journey</span>
            <span className="inline-block transition-transform duration-500 group-hover:translate-x-2">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3 border-b border-ink-foreground/20 py-8 md:flex-row md:items-center md:gap-12">
      <span className="meta w-40 shrink-0 opacity-40">{label}</span>
      {children}
    </div>
  );
}