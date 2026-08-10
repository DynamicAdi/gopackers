import { useEffect, useRef, useState } from "react";
import { motion, prefersReducedMotion } from "@/lib/motion";

export function Loader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const { gsap } = motion();
    if (prefersReducedMotion()) {
      onDone();
      gsap.set(root.current, { display: "none" });
      return;
    }
    const state = { n: 0 };
    const tl = gsap.timeline({ onComplete: onDone });
    tl.to(state, {
      n: 100,
      duration: 1.4,
      ease: "power2.inOut",
      onUpdate: () => setCount(Math.round(state.n)),
    })
      .to(bar.current, { scaleX: 1, duration: 1.4, ease: "power2.inOut" }, 0)
      .to(word.current, { yPercent: -120, duration: 0.9, ease: "expo.inOut" }, ">-0.1")
      .to(
        root.current,
        { clipPath: "inset(0 0 100% 0)", duration: 1.1, ease: "expo.inOut" },
        "<0.1",
      )
      .set(root.current, { display: "none" });
    return () => {
      tl.kill();
    };
  }, [onDone]);

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[1000] flex flex-col justify-between bg-ink px-6 py-8 text-ink-foreground md:px-10"
      style={{ clipPath: "inset(0 0 0% 0)" }}
    >
      <div className="meta flex justify-between opacity-60">
        <span>Go Packers</span>
        <span>01</span>
      </div>
      <div className="overflow-hidden">
        <div ref={word} className="display-lg">
          Go Packers
        </div>
      </div>
      <div className="flex items-end justify-between gap-6">
        <span className="meta opacity-60">Loading the first frame</span>
        <div className="flex flex-1 items-center gap-4">
          <span className="relative h-px flex-1 bg-ink-foreground/20">
            <span
              ref={bar}
              className="absolute inset-0 origin-left bg-ink-foreground"
              style={{ transform: "scaleX(0)" }}
            />
          </span>
          <span className="meta tabular-nums">{count}</span>
        </div>
      </div>
    </div>
  );
}