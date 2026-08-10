import { Heading } from "@/components/cinematic/Heading";

const pillars = ["Local experts", "Curated routes", "Authentic stays", "Small groups", "24/7 support"];

export function Philosophy() {
  return (
    <section className="bg-background px-6 py-40 md:px-10 md:py-56">
      <span className="meta opacity-50">09 — Philosophy</span>
      <Heading mode="lines" className="display-xl mt-10" lines={["We Don't", "Sell", "Packages."]} />
      <Heading
        mode="chars"
        className="display-xl mt-[26vh] text-right"
        lines={["We Create", "Stories You'll", "Remember."]}
      />
      <ul className="mt-32 grid gap-y-6 border-t border-border pt-10 md:grid-cols-5">
        {pillars.map((p, i) => (
          <li key={p} className="flex items-baseline gap-3">
            <span className="meta opacity-30">0{i + 1}</span>
            <span className="meta">{p}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}