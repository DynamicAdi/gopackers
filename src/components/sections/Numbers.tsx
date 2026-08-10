import { useRef } from "react";
import { useCounter } from "@/hooks/use-cinematic";
import { stats } from "@/data/stories";

function Stat({ value, suffix, label, decimals }: { value: number; suffix: string; label: string; decimals: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useCounter(ref, value, decimals);
  return (
    <div className="flex items-baseline gap-4 border-t border-ink-foreground/20 py-8">
      <span className="display-lg tabular-nums">
        <span ref={ref}>0</span>
        {suffix}
      </span>
      <span className="meta opacity-50">{label}</span>
    </div>
  );
}

export function Numbers() {
  return (
    <section className="bg-ink px-6 py-32 text-ink-foreground md:px-10">
      <div className="grid gap-x-20 md:grid-cols-2">
        {stats.map((s) => (
          <Stat
            key={s.label}
            value={s.value}
            suffix={s.suffix}
            label={s.label}
            decimals={s.value % 1 === 0 ? 0 : 1}
          />
        ))}
      </div>
    </section>
  );
}