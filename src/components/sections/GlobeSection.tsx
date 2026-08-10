import { Suspense, lazy, useEffect, useState } from "react";
import { Heading } from "@/components/cinematic/Heading";
import { destinations, type Destination } from "@/data/destinations";

const Globe = lazy(() => import("@/components/globe/Globe"));

export function GlobeSection() {
  const [mounted, setMounted] = useState(false);
  const [selected, setSelected] = useState<Destination>(destinations[3]!);

  useEffect(() => setMounted(true), []);

  return (
    <section className="relative grid min-h-[110svh] grid-cols-1 items-center gap-10 overflow-hidden bg-ink px-6 py-32 text-ink-foreground md:grid-cols-12 md:px-10">
      <div className="md:col-span-3">
        <span className="meta opacity-50">02 — The Map</span>
        <Heading
          mode="words"
          className="display-lg mt-6"
          lines={["Pick", "A Point."]}
        />
      </div>

      <div className="relative h-[52svh] md:col-span-6 md:h-[74svh]">
        {mounted && (
          <Suspense fallback={null}>
            <Globe selected={selected} onSelect={setSelected} />
          </Suspense>
        )}
        <span className="meta absolute bottom-0 left-0 opacity-40">
          Drag to rotate — tap a marker
        </span>
      </div>

      <div className="md:col-span-3">
        <div key={selected.id} className="animate-fade-in">
          <h3 className="display-serif">{selected.name}</h3>
          <p className="mt-3 font-serif text-2xl opacity-70">{selected.tagline}</p>
          <dl className="mt-10 space-y-6 border-t border-ink-foreground/15 pt-8">
            {[
              ["Region", selected.region],
              ["Duration", selected.duration],
              ["Season", selected.season],
              ["From", `₹${selected.from.toLocaleString("en-IN")}`],
            ].map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-6">
                <dt className="meta opacity-40">{k}</dt>
                <dd className="text-sm tracking-wide">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          {destinations.map((d) => (
            <button
              key={d.id}
              onClick={() => setSelected(d)}
              data-cursor="EXPLORE"
              className={
                "meta border px-3 py-2 transition-colors duration-500 " +
                (selected.id === d.id
                  ? "border-accent text-accent"
                  : "border-ink-foreground/20 opacity-60 hover:opacity-100")
              }
            >
              {d.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}