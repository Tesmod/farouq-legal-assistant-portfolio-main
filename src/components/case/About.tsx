import { about } from "@/content/siteContent";
import { Icon } from "./Icons";
import { Marginalia, Reveal, Section } from "./primitives";

export function About() {
  return (
    <Section id="about" docket="FILE 01 / PROFILE — CONT." tone="parchment" labelledBy="about-title">
      <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <Reveal><h2 id="about-title" className="text-[clamp(2rem,3vw+1rem,3.25rem)]">{about.heading}</h2></Reveal>
          <div className="mt-8 space-y-5">
            {about.bio.map((p, i) => <Reveal key={i} delay={0.08 * i}><p>{p}</p></Reveal>)}
          </div>
          <Reveal delay={0.2}>
            <div className="notch relative mt-12 bg-ink p-7 text-parchment">
              <div className="flex items-center gap-3"><Icon name="shield" className="h-7 w-7 text-gold" /><h3 className="text-2xl">{about.confidentiality.heading}</h3></div>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {about.confidentiality.points.map((pt) => (
                  <li key={pt} className="flex gap-2 text-[0.95rem] text-mist"><span className="mt-2.5 h-px w-3 shrink-0 bg-gold" />{pt}</li>
                ))}
              </ul>
              <Marginalia className="mt-5 block">Handled with discretion.</Marginalia>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <div className="relative">
            <h3 className="docket mb-3 text-slate">Quick facts</h3>
            <dl className="border-t border-slate/30">
              {about.quickFacts.map((f) => (
                <div key={f.label} className="grid grid-cols-[minmax(0,7rem)_minmax(0,1fr)] gap-4 border-b border-slate/20 py-3.5">
                  <dt className="docket pt-1 text-slate/80">{f.label}</dt>
                  <dd className="min-w-0">{f.value}</dd>
                </div>
              ))}
            </dl>
            <Marginalia className="absolute -right-2 -top-2 hidden -rotate-3 text-slate/80 lg:block">Reviewed.</Marginalia>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
