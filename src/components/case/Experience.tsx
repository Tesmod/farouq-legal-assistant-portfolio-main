import { experience } from "@/content/siteContent";
import { Reveal, Section, card } from "./primitives";

export function Experience() {
  return (
    <Section id="experience" docket="FILE 03 / EXPERIENCE" tone="parchment" labelledBy="exp-title">
      <Reveal><h2 id="exp-title" className="text-[clamp(2rem,3vw+1rem,3.25rem)]">Organizations I have worked with.</h2></Reveal>
      <p className="mt-3 max-w-2xl text-slate/80">Some names are anonymised to respect client confidentiality.</p>
      <ol className="relative mt-12 grid gap-8 border-l border-slate/30 pl-6 md:border-l-0 md:pl-0 md:grid-cols-2 md:gap-x-10">
        {experience.map((e, i) => (
          <Reveal as="li" key={e.org} delay={0.08 * i} className={i % 2 === 1 ? "md:mt-16" : ""}>
            <article className={`${card} relative bg-parchment p-6 hover:border-slate`} style={{ borderColor: "color-mix(in oklab, var(--slate) 25%, transparent)" }}>
              <span aria-hidden="true" className="absolute -left-[31px] top-7 h-2.5 w-2.5 rotate-45 bg-slate md:hidden" />
              <p className="docket text-slate/70">Reg. {String(i + 1).padStart(3, "0")} · {e.type} · {e.country}</p>
              <h3 className="mt-3 font-display text-2xl tracking-tight">{e.org}</h3>
              <p className="mt-1 text-sm"><span className="font-medium">{e.role}</span> <span className="text-slate/70">· {e.years}</span></p>
              <ul className="mt-4 space-y-2 border-t border-slate/15 pt-4">
                {e.outcomes.map((o) => <li key={o} className="flex gap-2.5 text-[0.95rem]"><span className="mt-2.5 h-px w-3 shrink-0 bg-slate" />{o}</li>)}
              </ul>
            </article>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
