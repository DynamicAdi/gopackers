import { useEffect, useRef, useState } from "react";
import { motion } from "@/lib/motion";

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const { gsap } = motion();
    const el = dot.current;
    if (!el) return;
    document.documentElement.classList.add("cursor-hidden");
    gsap.set(el, { xPercent: -50, yPercent: -50, opacity: 0 });
    const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });

    const move = (e: MouseEvent) => {
      gsap.to(el, { opacity: 1, duration: 0.3, overwrite: "auto" });
      xTo(e.clientX);
      yTo(e.clientY);
      const target = (e.target as HTMLElement)?.closest?.("[data-cursor]") as HTMLElement | null;
      const next = target?.dataset["cursor"] ?? "";
      setLabel(next);
      setActive(Boolean(next));
    };
    const leave = () => gsap.to(el, { opacity: 0, duration: 0.2 });

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
      document.documentElement.classList.remove("cursor-hidden");
    };
  }, []);

  return (
    <div
      ref={dot}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[999] hidden items-center justify-center rounded-full bg-foreground text-background transition-[width,height] duration-500 ease-out md:flex"
      style={{ width: active ? 86 : 12, height: active ? 86 : 12 }}
    >
      <span className="meta text-[10px] opacity-90">{label}</span>
    </div>
  );
}