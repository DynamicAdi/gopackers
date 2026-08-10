import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, RotateCcw, X } from "lucide-react";
import { Heading } from "@/components/cinematic/Heading";
import {
  budgets,
  destinations,
  durations,
  months,
  travelStyles,
} from "@/data/destinations";

/**
 * A single "manifest" row — a numbered question with its answers laid out
 * as an inline, editorial word-list rather than pill buttons. Ties the
 * filter panel to the "Five quiet questions" copy and to the ticket/manifest
 * numbering used again on the result cards below.
 */
function FilterRow({
  index,
  label,
  value,
  options,
  onChange,
}: {
  index: number;
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}) {
  const full = ["Any", ...options];

  return (
    <div className="border-t border-border/70 py-8">
      <div className="flex items-baseline gap-3">
        <span className="meta tabular-nums opacity-30">
          {String(index).padStart(2, "0")}
        </span>
        <span className="meta opacity-50">{label}</span>
      </div>
      <div className="mt-4 flex flex-wrap items-baseline font-serif text-2xl leading-relaxed md:text-[1.75rem]">
        {full.map((o, i) => {
          const v = o === "Any" ? "" : o;
          const active = value === v;
          return (
            <span key={o} className="flex items-baseline">
              <button
                onClick={() => onChange(v)}
                aria-pressed={active}
                className={
                  "relative rounded-sm pb-0.5 transition-colors duration-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground/40 " +
                  (active
                    ? "text-foreground"
                    : "text-foreground/30 hover:text-foreground/60")
                }
              >
                {o}
                <span
                  className={
                    "absolute inset-x-0 -bottom-0.5 h-px origin-left bg-foreground transition-transform duration-500 " +
                    (active ? "scale-x-100" : "scale-x-0")
                  }
                />
              </button>
              {i < full.length - 1 && (
                <span className="mx-2 text-foreground/15">/</span>
              )}
            </span>
          );
        })}
      </div>
    </div>
  );
}

/** Odometer-style count-up so the result total never just snaps. */
function AnimatedNumber({ value }: { value: number }) {
  const [display, setDisplay] = useState(value);
  const prevRef = useRef(value);

  useEffect(() => {
    const from = prevRef.current;
    const to = value;
    if (from === to) return;

    const duration = 380;
    const start = performance.now();
    let raf: number;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(from + (to - from) * eased));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        prevRef.current = to;
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return <>{String(display).padStart(2, "0")}</>;
}

/**
 * Wraps each result card so it always plays its entrance, whether that's
 * the first render or the result of loosening a filter — the whole grid
 * remounts on filter change (see `key={resultsKey}` below), which re-fires
 * this per card with a staggered delay.
 */
function RevealCard({
  index,
  children,
}: {
  index: number;
  children: React.ReactNode;
}) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      style={{ transitionDelay: `${index * 70}ms` }}
      className={
        "transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] " +
        (shown ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0")
      }
    >
      {children}
    </div>
  );
}

export function Explorer() {
  const [destination, setDestination] = useState("");
  const [style, setStyle] = useState("");
  const [duration, setDuration] = useState("");
  const [budget, setBudget] = useState("");
  const [month, setMonth] = useState("");

  const results = useMemo(() => {
    const dur = durations.find((d) => d.label === duration);
    const bud = budgets.find((b) => b.label === budget);
    return destinations.filter((d) => {
      if (destination && d.name !== destination) return false;
      if (style && d.style !== style) return false;
      if (dur && (d.days <= dur.min || d.days > dur.max)) return false;
      if (bud && (d.from < bud.min || d.from > bud.max)) return false;
      if (month && !d.months.includes(month)) return false;
      return true;
    });
  }, [destination, style, duration, budget, month]);

  const clearAll = () => {
    setDestination("");
    setStyle("");
    setDuration("");
    setBudget("");
    setMonth("");
  };

  const activeFilters = [
    destination && {
      key: "destination",
      label: destination,
      clear: () => setDestination(""),
    },
    style && { key: "style", label: style, clear: () => setStyle("") },
    duration && {
      key: "duration",
      label: duration,
      clear: () => setDuration(""),
    },
    budget && { key: "budget", label: budget, clear: () => setBudget("") },
    month && { key: "month", label: month, clear: () => setMonth("") },
  ].filter(Boolean) as { key: string; label: string; clear: () => void }[];

  const resultsKey = `${destination}|${style}|${duration}|${budget}|${month}`;

  return (
    <section className="relative overflow-hidden bg-secondary px-6 py-32 md:px-10 md:py-44">
      <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <span className="meta opacity-50">
            04 — Package Explorer · {destinations.length} routes
          </span>
          <Heading
            mode="lines"
            className="display-lg mt-6"
            lines={["Where", "Do You", "Want To Go?"]}
          />
          <p className="mt-8 max-w-[34ch] font-serif text-2xl leading-snug opacity-60">
            Five quiet questions. We shape the rest of the film around your answers.
          </p>

          <div className="mt-12">
            <FilterRow
              index={1}
              label="Destination"
              value={destination}
              options={destinations.map((d) => d.name)}
              onChange={setDestination}
            />
            <FilterRow
              index={2}
              label="Travel style"
              value={style}
              options={travelStyles}
              onChange={setStyle}
            />
            <FilterRow
              index={3}
              label="Duration"
              value={duration}
              options={durations.map((d) => d.label)}
              onChange={setDuration}
            />
            <FilterRow
              index={4}
              label="Budget"
              value={budget}
              options={budgets.map((b) => b.label)}
              onChange={setBudget}
            />
            <FilterRow
              index={5}
              label="Month"
              value={month}
              options={months}
              onChange={setMonth}
            />
          </div>
        </div>

        <div className="md:col-span-7">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-border pb-6">
            <div>
              <span className="meta opacity-50">Showing</span>
              <p
                aria-live="polite"
                className="mt-1 font-serif text-4xl tabular-nums md:text-5xl"
              >
                <AnimatedNumber value={results.length} />{" "}
                <span className="text-lg opacity-40">
                  {results.length === 1 ? "journey" : "journeys"}
                </span>
              </p>
            </div>
            <button
              data-cursor="GO"
              onClick={() =>
                document.querySelector("#booking")?.scrollIntoView({ behavior: "smooth" })
              }
              className="group meta flex items-center gap-3"
            >
              Reserve a journey
              <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
            </button>
          </div>

          {activeFilters.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {activeFilters.map((f) => (
                <button
                  key={f.key}
                  onClick={f.clear}
                  className="group flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs tracking-wide text-foreground/70 transition-colors duration-300 hover:border-foreground/40 hover:text-foreground"
                >
                  {f.label}
                  <X className="h-3 w-3 opacity-50 transition-opacity duration-300 group-hover:opacity-100" />
                </button>
              ))}
              {activeFilters.length > 1 && (
                <button
                  onClick={clearAll}
                  className="meta ml-1 opacity-40 underline-offset-4 transition-opacity duration-300 hover:opacity-80 hover:underline"
                >
                  Clear all
                </button>
              )}
            </div>
          )}

          <div key={resultsKey} className="mt-10 grid gap-6 sm:grid-cols-2">
            {results.map((d, i) => (
              <RevealCard key={d.id} index={i}>
                <article
                  data-cursor="EXPLORE"
                  className="group relative overflow-hidden rounded-sm border border-border bg-card transition-shadow duration-700 hover:shadow-2xl"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={d.image}
                      alt={`${d.name} — ${d.tagline}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.07]"
                    />
                    <span className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-background/90 font-serif text-sm backdrop-blur-sm">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="absolute right-4 top-4 flex translate-y-2 items-center gap-1 rounded-full bg-background/90 px-3 py-1.5 text-[11px] tracking-wide opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      View journey
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </div>
                  <div className="p-6">
                    <span className="meta opacity-40">
                      {d.region}
                      {d.style ? ` · ${d.style}` : ""}
                    </span>
                    <h3 className="mt-3 text-3xl tracking-tight">{d.name}</h3>
                    <p className="mt-2 font-serif text-lg opacity-60">{d.tagline}</p>
                    <div className="mt-6 flex items-end justify-between border-t border-border pt-5">
                      <span className="meta opacity-40">{d.duration}</span>
                      <div className="text-right">
                        <span className="meta block opacity-40">From</span>
                        <span className="mt-1 block text-lg tracking-tight tabular-nums">
                          ₹{d.from.toLocaleString("en-IN")}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              </RevealCard>
            ))}

            {results.length === 0 && (
              <div className="border-t border-border py-16 sm:col-span-2">
                <p className="max-w-[38ch] font-serif text-3xl leading-snug opacity-70">
                  Nothing matches yet.
                </p>
                <p className="mt-3 max-w-[42ch] text-sm opacity-50">
                  The good routes rarely fit a form. Loosen a filter, or start over.
                </p>
                <button
                  onClick={clearAll}
                  className="meta group mt-6 flex items-center gap-2 opacity-70 transition-opacity duration-300 hover:opacity-100"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}