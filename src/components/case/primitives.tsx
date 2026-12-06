import { motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Fade and rise 16px when scrolled into view. */
export function Reveal({ children, delay = 0, className = "", as = "div" }: { children: ReactNode; delay?: number; className?: string; as?: "div" | "li" }) {
  const C = as === "li" ? motion.li : motion.div;
  return (
    <C className={className} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, ease: EASE, delay }}>
      {children}
    </C>
  );
}

/** Monospace docket label that types itself in. */
export function Docket({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [n, setN] = useState(text.length);
  useEffect(() => {
    if (reduce || !inView) return;
    setN(0);
    let i = 0;
    const id = window.setInterval(() => { i += 1; setN(i); if (i >= text.length) window.clearInterval(id); }, 35);
    return () => window.clearInterval(id);
  }, [inView, reduce, text]);
  return (
    <span ref={ref} className={`docket ${className}`} aria-label={text}>
      <span aria-hidden="true">{text.slice(0, n)}<span className="opacity-0">{text.slice(n)}</span></span>
    </span>
  );
}

/** Small italic annotation in the margin. */
export function Marginalia({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`font-display italic text-sm text-gold ${className}`}>{children}</span>;
}

/** Rotated seal that thumps in. */
export function Stamp({ children, rotate = -3, className = "" }: { children: ReactNode; rotate?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, scale: 1.15, rotate }} whileInView={{ opacity: 1, scale: 1, rotate }}
      viewport={{ once: true }} transition={{ duration: 0.45, ease: EASE }}>
      {children}
    </motion.div>
  );
}

/** Section wrapper with the margin line and docket label. */
export function Section({ id, docket, tone, children, labelledBy }: { id: string; docket: string; tone: "ink" | "parchment" | "deep"; children: ReactNode; labelledBy: string }) {
  const bg = tone === "parchment" ? "bg-parchment text-slate" : tone === "deep" ? "bg-deep text-parchment" : "bg-ink text-parchment";
  return (
    <section id={id} aria-labelledby={labelledBy} className={`relative ${bg} py-20 md:py-28`}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-16 hidden w-px bg-gold-soft md:block" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gold-soft" />
      <div className="mx-auto max-w-6xl px-5 md:pl-24 md:pr-32">
        <Docket text={docket} className={`mb-6 block ${tone === "parchment" ? "text-slate" : "text-gold"}`} />
        {children}
      </div>
    </section>
  );
}

export const btnPrimary =
  "notch sweep inline-flex min-h-11 items-center justify-center gap-2 bg-gold px-6 py-3 font-medium text-ink transition-transform hover:-translate-y-0.5";
export const btnGhost =
  "sweep inline-flex min-h-11 items-center justify-center gap-2 border border-gold px-6 py-3 font-medium transition-colors hover:bg-gold-soft";
export const card =
  "notch relative border border-gold-soft transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-gold";
