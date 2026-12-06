import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { credentials, services } from "@/content/siteContent";
import { Icon } from "./Icons";
import { ClioStamp, MyCaseStamp, PPStamp } from "./Hero";
import { Reveal, Section, Stamp, card } from "./primitives";

type Cert = { name: string; status: string; issued: string; summary: string; certificate: string };

function Certificate({ cert }: { cert: Cert }) {
  const [open, setOpen] = useState(false);
  const isPdf = cert.certificate.toLowerCase().endsWith(".pdf");
  const preview = credentials.certificatePreview;

  return (
    <figure className="min-w-0 md:col-span-2 lg:col-span-1">
      <figcaption className="docket mb-2 flex items-center justify-between gap-3 text-mist">
        <span>{preview.label}</span>
      </figcaption>
      {cert.certificate ? (
        <>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="group notch block w-full overflow-hidden border border-gold-soft bg-parchment p-2 text-left"
            aria-label={`Enlarge ${cert.name} certificate`}
          >
            {isPdf ? (
              <div className="grid aspect-[4/3] place-items-center border border-slate/20 text-slate">
                <div className="text-center">
                  <Icon name="document" className="mx-auto h-8 w-8" />
                  <p className="docket mt-2">{preview.pdfLabel}</p>
                </div>
              </div>
            ) : (
              <img
                src={cert.certificate}
                alt={`${cert.name} certificate`}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
              />
            )}
          </button>

          <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="notch max-h-[92vh] max-w-5xl overflow-y-auto rounded-none border-gold-soft bg-deep text-parchment">
              <p className="docket pr-8 text-gold">Credential · {cert.status}</p>
              <DialogTitle className="font-display text-3xl font-normal">{cert.name}</DialogTitle>
              <DialogDescription className="text-mist">Issued {cert.issued}</DialogDescription>
              {isPdf ? (
                <iframe
                  src={cert.certificate}
                  title={`${cert.name} certificate`}
                  className="h-[75vh] w-full border border-gold-soft bg-parchment"
                />
              ) : (
                <div className="notch grid min-h-80 place-items-center overflow-hidden border border-gold-soft bg-parchment p-3">
                  <img
                    src={cert.certificate}
                    alt={`${cert.name} certificate enlarged`}
                    className="max-h-[75vh] w-full object-contain"
                  />
                </div>
              )}
            </DialogContent>
          </Dialog>
        </>
      ) : (
        <div className="notch aspect-[4/3] w-full bg-parchment p-2 text-slate">
          <div className="grid h-full place-items-center border border-dashed border-slate/30 p-5 text-center">
            <div>
              <Icon name="document" className="mx-auto h-10 w-10 text-slate/60" />
              <p className="docket mt-3">{preview.emptyTitle}</p>
              <p className="mx-auto mt-2 max-w-48 text-xs leading-5 text-slate/70">{preview.emptyHint}</p>
            </div>
          </div>
        </div>
      )}
    </figure>
  );
}

export function Credentials() {
  const { practicePanther: pp, clio, myCase } = credentials;
  const items: { cert: Cert; stamp: React.ReactNode }[] = [
    { cert: pp, stamp: <PPStamp size={110} /> },
    { cert: clio, stamp: <ClioStamp size={110} /> },
    { cert: myCase, stamp: <MyCaseStamp size={110} /> },
  ];
  return (
    <Section id="credentials" docket="FILE 02 / CREDENTIALS" tone="ink" labelledBy="cred-title">
      <Reveal><h2 id="cred-title" className="max-w-2xl text-[clamp(2rem,3vw+1rem,3.25rem)]">Certified in the tools <em className="text-gold">your practice</em> runs on.</h2></Reveal>
      <div className="mt-12 grid gap-6">
        {items.map(({ cert, stamp }, i) => (
          <Reveal key={cert.name} delay={0.08 * i}>
            <article className={`${card} grid gap-6 bg-raised p-6 sm:p-7 md:grid-cols-[auto_minmax(0,1fr)] md:items-center lg:grid-cols-[auto_minmax(0,1fr)_minmax(0,18rem)]`}>
              <Stamp rotate={i % 2 ? 3 : -3}>{stamp}</Stamp>
              <div className="min-w-0">
                <p className="inline-flex items-center gap-2 bg-success px-2.5 py-1 notch-sm docket text-parchment"><Icon name="seal" className="h-4 w-4" /> {cert.status}</p>
                <h3 className="mt-3 text-2xl">{cert.name}</h3>
                <p className="docket mt-1 text-mist">Issued {cert.issued}</p>
                <p className="mt-3 text-mist">{cert.summary}</p>
              </div>
              <Certificate cert={cert} />
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <h3 className="docket mt-14 text-mist">Tools I work in</h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {credentials.tools.map((t) => <li key={t} className="notch-sm border border-gold-soft px-3 py-1.5 text-sm text-parchment">{t}</li>)}
        </ul>
      </Reveal>

      <div id="services" className="mt-20">
        <Reveal><h3 className="text-3xl">What I handle</h3></Reveal>
        <ol className="mt-8 border-t border-gold-soft">
          {services.map((s, i) => (
            <Reveal as="li" key={s.title} delay={0.08 * i}>
              <div className="group grid grid-cols-[auto_minmax(0,1fr)] gap-5 border-b border-gold-soft py-5 md:grid-cols-[3rem_auto_minmax(0,16rem)_minmax(0,1fr)] md:items-center">
                <span className="docket hidden text-mist md:block">{String(i + 1).padStart(2, "0")}</span>
                <Icon name={s.icon} className="h-7 w-7 text-gold" />
                <div className="min-w-0 md:contents">
                  <p className="font-display text-xl">{s.title}</p>
                  <p className="text-mist">{s.outcome}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}
