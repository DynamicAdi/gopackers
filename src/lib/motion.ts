import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function motion() {
  if (!registered && typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    registered = true;
  }
  return { gsap, ScrollTrigger };
}

export const EASE = "power3.out";
export const EASE_SLOW = "expo.out";

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** Split a node's text into per-character spans (returns the created spans). */
export function splitChars(node: HTMLElement) {
  const text = node.textContent ?? "";
  node.textContent = "";
  return [...text].map((ch) => {
    const span = document.createElement("span");
    span.textContent = ch === " " ? "\u00A0" : ch;
    span.style.display = "inline-block";
    span.style.willChange = "transform";
    node.appendChild(span);
    return span;
  });
}

/** Split a node's text into per-word spans wrapped in overflow-hidden masks. */
export function splitWords(node: HTMLElement) {
  const words = (node.textContent ?? "").split(/\s+/).filter(Boolean);
  node.textContent = "";
  return words.map((word, i) => {
    const mask = document.createElement("span");
    mask.style.display = "inline-block";
    mask.style.overflow = "hidden";
    mask.style.verticalAlign = "top";
    const inner = document.createElement("span");
    inner.style.display = "inline-block";
    inner.textContent = word;
    mask.appendChild(inner);
    node.appendChild(mask);
    if (i < words.length - 1) node.appendChild(document.createTextNode(" "));
    return inner;
  });
}