import { process } from "@/content/siteContent";
import { Reveal, Section } from "./primitives";

export function Process() {
  return (
    <Section id="process" docket="FILE 05A / PROCEDURE" tone="deep" labelledBy="proc-title">
      <Reveal><h2 id="proc-title" className="text-[clamp(2rem,3vw+1rem,3.25rem)]">How we start working together.</h2></Reveal>
      <div className="relative mt-12">
      <div aria-hidden="true" className="absolute left-0 right-0 top-3 hidden h-px bg-gold-soft md:block" />
      <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
        {process.map((s, i) => (
          <Reveal as="li" key={s.title} delay={0.08 * i} className="relative">
            <span className="notch-sm relative inline-block bg-gold px-2 py-0.5 docket text-ink">Step {String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-4 text-xl">{s.title}</h3>
            <p className="mt-2 text-mist">{s.text}</p>
          </Reveal>
        ))}
      </ol>
      </div>
    </Section>
  );
}
