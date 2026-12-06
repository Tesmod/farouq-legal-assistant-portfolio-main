import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { exhibitCategories, exhibits, type ExhibitCategory } from "@/content/siteContent";
import { EASE, Reveal, Section, card } from "./primitives";

type Exhibit = (typeof exhibits)[number];

function Paper({ id, big = false }: { id: string; big?: boolean }) {
  const lines = big ? [90, 70, 85, 0, 60, 95, 40, 80, 0, 75, 88, 50, 92, 65] : [90, 70, 85, 0, 60, 95, 40, 80];
  return (
    <div className={`notch relative bg-parchment ${big ? "p-8" : "p-5"}`} aria-hidden="true">
      <div className="flex items-center justify-between"><span className="docket text-[9px] text-slate">Exhibit {id}</span><span className="h-2 w-10 bg-slate/80" /></div>
      <div className="mt-4 space-y-2">
        {lines.map((w, i) => w === 0 ? <div key={i} className="h-2" /> : (
          <div key={i} className={`h-1.5 ${i % 3 === 1 ? "bg-slate" : "bg-slate/25"}`} style={{ width: `${w}%` }} />
        ))}
      </div>
      <span className="docket absolute bottom-3 right-4 rotate-[-4deg] border border-slate/50 px-1.5 text-[8px] text-slate/70">Redacted</span>
    </div>
  );
}

function ExhibitPreview({ exhibit, big = false }: { exhibit: Exhibit; big?: boolean }) {
  if (exhibit.image) {
    return (
      <div className={`notch relative overflow-hidden bg-parchment ${big ? "h-[55vh] min-h-80 p-4" : "h-52 p-2"}`}>
        <img
          src={exhibit.image}
          alt={`Preview of ${exhibit.title}`}
          className="h-full w-full object-contain"
        />
        <span
          aria-hidden="true"
          className="docket absolute bottom-5 right-5 rotate-[-5deg] border-2 border-slate/70 px-3 py-1 text-sm font-bold tracking-[0.18em] text-slate/70"
        >
          REDACTED
        </span>
      </div>
    );
  }

  return <Paper id={exhibit.id} big={big} />;
}

export function Exhibits() {
  const [filter, setFilter] = useState<ExhibitCategory | "All">("All");
  const [open, setOpen] = useState<Exhibit | null>(null);
  const shown = exhibits.filter((e) =>
    filter === "All" ||
    e.category === filter ||
    (filter === "Managing Documents" && e.category === "Managing Documents in Clio")
  );
  return (
    <Section id="exhibits" docket="FILE 04 / EXHIBITS" tone="ink" labelledBy="ex-title">
      <Reveal><h2 id="ex-title" className="text-[clamp(2rem,3vw+1rem,3.25rem)]">Exhibits.</h2></Reveal>
      <p className="mt-3 font-display italic text-gold">All samples are anonymized and used with permission.</p>
      <div role="group" aria-label="Filter exhibits by category" className="mt-8 flex flex-wrap gap-2">
        {(["All", ...exhibitCategories] as const).map((c) => (
          <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)}
            className={`notch-sm min-h-11 border px-4 text-sm transition-colors ${filter === c ? "border-gold bg-gold text-ink" : "border-gold-soft text-parchment hover:border-gold"}`}>{c}</button>
        ))}
      </div>
      <LayoutGroup>
        <motion.ul layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((e) => (
              <motion.li key={e.id} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.4, ease: EASE }}>
                <button type="button" onClick={() => setOpen(e)} className={`${card} group block h-full w-full bg-raised p-5 text-left`}>
                  <ExhibitPreview exhibit={e} />
                  <p className="docket mt-5 text-gold">Exhibit {e.id} · {e.category}</p>
                  <h3 className="mt-2 text-xl">{e.title}</h3>
                  <p className="mt-2 text-sm text-mist">{e.description}</p>
                  <p className="docket mt-4 text-[10px] text-mist">Tools: {e.tools.join(", ")}</p>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </LayoutGroup>
      <Dialog open={open !== null} onOpenChange={(o) => { if (!o) setOpen(null); }}>
        <DialogContent className="notch max-h-[90vh] overflow-y-auto rounded-none border-gold-soft bg-deep text-parchment sm:max-w-2xl">
          {open && (
            <>
              <p className="docket text-gold">Exhibit {open.id} · {open.category}</p>
              <DialogTitle className="font-display text-3xl font-normal">{open.title}</DialogTitle>
              <DialogDescription className="text-mist">{open.description}</DialogDescription>
              <ExhibitPreview exhibit={open} big />
              <p className="docket text-mist">Tools: {open.tools.join(", ")}</p>
            </>
          )}
        </DialogContent>
      </Dialog>
    </Section>
  );
}
