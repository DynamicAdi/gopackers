import { useRef } from "react";
import { useSplitReveal } from "@/hooks/use-cinematic";
import { cn } from "@/lib/utils";

type Mode = "lines" | "words" | "chars" | "clip" | "blur" | "scale";
type Tone = "h1" | "h2" | "h3" | "p" | "div";

export function Heading({
  lines,
  mode = "lines",
  as = "h2",
  className,
  lineClassName,
  delay,
}: {
  lines: string[];
  mode?: Mode;
  as?: Tone;
  className?: string;
  lineClassName?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  useSplitReveal(ref, mode, { delay });

  const children = lines.map((line, i) => (
    <span key={`${line}-${i}`} className="line-mask">
      <span data-line className={cn("block", lineClassName)}>
        {line}
      </span>
    </span>
  ));
  const cls = cn("block", className);

  if (as === "h1") {
    return (
      <h1 ref={ref} className={cls}>
        {children}
      </h1>
    );
  }
  if (as === "h3") {
    return (
      <h3 ref={ref} className={cls}>
        {children}
      </h3>
    );
  }
  if (as === "p" || as === "div") {
    return (
      <div ref={ref as unknown as React.RefObject<HTMLDivElement>} className={cls}>
        {children}
      </div>
    );
  }
  return (
    <h2 ref={ref} className={cls}>
      {children}
    </h2>
  );
}