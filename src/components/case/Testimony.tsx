import { useRef, useState } from "react";
import { testimonials } from "@/content/siteContent";
import { Icon } from "./Icons";
import { Reveal, Section, card } from "./primitives";

function Statement({ t, i }: { t: (typeof testimonials)[number]; i: number }) {
  return (
    <figure className={`${card} bg-parchment p-7`} style={{ borderColor: "color-mix(in oklab, var(--slate) 25%, transparent)" }}>
      <div className="flex items-start justify-between">
        <Icon name="quote" className="h-10 w-10 text-slate" />
        <span className="docket text-slate/70">Statement {String(i + 1).padStart(2, "0")}</span>
      </div>
      <blockquote className="mt-5 font-display text-xl leading-snug">“{t.quote}”</blockquote>
      <p className="mt-5 border-l-2 border-slate pl-3 font-medium">{t.result}</p>
      <figcaption className="mt-6 flex items-end justify-between gap-4 border-t border-slate/15 pt-4">
        <div className="min-w-0 text-sm">
          <p className="font-medium">{t.name}</p>
          <p className="text-slate/75">{t.title}, {t.org} · {t.country}</p>
        </div>
        <span className="grid h-14 w-14 shrink-0 rotate-3 place-items-center rounded-full border-2 border-slate p-0.5">
          <span className="grid h-full w-full place-items-center rounded-full border border-slate docket text-[8px] text-slate">Verified</span>
        </span>
      </figcaption>
    </figure>
  );
}

export function Testimony() {
  const track = useRef<HTMLUListElement>(null);
  const [idx, setIdx] = useState(0);
  const go = (i: number) => {
    const el = track.current?.children[i] as HTMLElement | undefined;
    el?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
  };
  return (
    <Section id="testimony" docket="FILE 05 / TESTIMONY" tone="parchment" labelledBy="test-title">
      <Reveal><h2 id="test-title" className="text-[clamp(2rem,3vw+1rem,3.25rem)]">Witness statements.</h2></Reveal>
      {/* Desktop masonry */}
      <div className="mt-12 hidden gap-6 md:columns-2 md:block">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={0.08 * i} className={`mb-6 break-inside-avoid ${i === 1 ? "md:mt-12" : ""}`}><Statement t={t} i={i} /></Reveal>
        ))}
      </div>
      {/* Mobile carousel */}
      <div className="mt-10 md:hidden" role="region" aria-roledescription="carousel" aria-label="Testimonials">
        <ul ref={track} className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none]"
          onScroll={(e) => { const el = e.currentTarget; setIdx(Math.round(el.scrollLeft / (el.scrollWidth / testimonials.length))); }}>
          {testimonials.map((t, i) => (
            <li key={t.name} className="w-[85%] shrink-0 snap-start" aria-label={`${i + 1} of ${testimonials.length}`}><Statement t={t} i={i} /></li>
          ))}
        </ul>
        <div className="mt-4 flex justify-center">
          {testimonials.map((t, i) => (
            <button key={t.name} type="button" onClick={() => go(i)} aria-label={`Show statement ${i + 1}`} aria-current={idx === i}
              className="grid h-11 w-11 place-items-center">
              <span className={`h-2 transition-all ${idx === i ? "w-6 bg-slate" : "w-2 bg-slate/30"}`} />
            </button>
          ))}
        </div>
      </div>
    </Section>
  );
}
