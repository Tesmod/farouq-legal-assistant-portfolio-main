import { useState, type FormEvent } from "react";
import { z } from "zod";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { contact } from "@/content/siteContent";
import { Icon } from "./Icons";
import { EASE, Reveal, Section, btnPrimary } from "./primitives";

const schema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  organization: z.string().trim().max(150),
  country: z.string().trim().max(80),
  support_type: z.string().min(1, "Please choose the type of support."),
  message: z.string().trim().min(10, "Please add a few words (10 characters or more).").max(2000),
  contact_method: z.string().min(1),
});
type Fields = z.infer<typeof schema>;
const empty: Fields = { name: "", email: "", organization: "", country: "", support_type: "", message: "", contact_method: "Email" };

const inputCls = "w-full border-0 border-b border-slate/40 bg-transparent px-0 py-2.5 text-slate placeholder:text-slate/50 focus:border-slate focus:outline-hidden focus-visible:outline-2";

export function Contact() {
  const [f, setF] = useState<Fields>(empty);
  const [hp, setHp] = useState("");
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const set = (k: keyof Fields) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });

  const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(`New matter inquiry from ${f.name || "website"}`)}&body=${encodeURIComponent(
    `NEW MATTER INQUIRY\n\n` +
    `Name: ${f.name || "—"}\n` +
    `Email: ${f.email || "—"}\n` +
    `Firm / Organization: ${f.organization || "—"}\n` +
    `Country: ${f.country || "—"}\n` +
    `Support needed: ${f.support_type || "—"}\n` +
    `Preferred contact method: ${f.contact_method || "—"}\n\n` +
    `MESSAGE\n${f.message || "—"}`
  )}`;

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (hp) { setState("done"); return; } // honeypot
    const r = schema.safeParse(f);
    if (!r.success) {
      const errs: Partial<Record<keyof Fields, string>> = {};
      for (const issue of r.error.issues) { const k = issue.path[0] as keyof Fields; errs[k] ??= issue.message; }
      setErrors(errs);
      return;
    }
    setErrors({});
    setState("sending");
    const { error } = await supabase.from("contact_submissions").insert({
      ...r.data, organization: r.data.organization || null, country: r.data.country || null,
    });
    if (!error) {
      window.location.href = mailto;
    }
    setState(error ? "error" : "done");
  }

  const field = (k: keyof Fields, label: string, el: React.ReactNode) => (
    <div>
      <label htmlFor={k} className="docket text-slate/80">{label}</label>
      {el}
      {errors[k] && <p id={`${k}-err`} className="mt-1 text-sm font-medium text-[color:var(--slate)]">⚠ {errors[k]}</p>}
    </div>
  );
  const aria = (k: keyof Fields) => ({ id: k, "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-err` : undefined });

  return (
    <Section id="contact" docket="FILE 06 / CONTACT" tone="ink" labelledBy="contact-title">
      <Reveal><h2 id="contact-title" className="text-[clamp(2.25rem,4vw+1rem,4rem)]">{contact.heading}</h2></Reveal>
      <p className="mt-3 text-lg text-mist">{contact.sub}</p>
      <div className="mt-12 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <div className="notch relative bg-parchment p-6 text-slate sm:p-9">
          <p className="docket mb-6 flex justify-between text-slate/70"><span>Intake sheet</span><span>Ref. NEW</span></p>
          {state === "done" ? (
            <motion.div className="grid place-items-center py-16 text-center" initial={{ opacity: 0, scale: 1.15 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.45, ease: EASE }}>
              <div className="grid h-40 w-40 -rotate-6 place-items-center border-4 border-double border-success p-2 text-success notch">
                <div><Icon name="seal" className="mx-auto h-8 w-8" /><p className="docket mt-2 text-base">Received</p></div>
              </div>
              <p className="mt-8 font-display text-2xl">Thank you. Your inquiry has been submitted.</p>
              <p className="mt-2 text-slate/80">I will reply within the hour.</p>
            </motion.div>
          ) : (
            <form onSubmit={submit} noValidate className="grid gap-6 sm:grid-cols-2">
              <div className="absolute -left-[9999px]" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input id="website" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} />
              </div>
              {field("name", "Name *", <input {...aria("name")} className={inputCls} value={f.name} onChange={set("name")} autoComplete="name" />)}
              {field("email", "Email *", <input {...aria("email")} type="email" className={inputCls} value={f.email} onChange={set("email")} autoComplete="email" />)}
              {field("organization", "Firm / Organization", <input {...aria("organization")} className={inputCls} value={f.organization} onChange={set("organization")} autoComplete="organization" />)}
              {field("country", "Country", <input {...aria("country")} className={inputCls} value={f.country} onChange={set("country")} autoComplete="country-name" />)}
              <div className="sm:col-span-2">
                {field("support_type", "Type of support needed *", (
                  <select {...aria("support_type")} className={inputCls} value={f.support_type} onChange={set("support_type")}>
                    <option value="">Select…</option>
                    {contact.supportTypes.map((t) => <option key={t}>{t}</option>)}
                  </select>
                ))}
              </div>
              <div className="sm:col-span-2">
                {field("message", "Message *", <textarea {...aria("message")} rows={5} className={`${inputCls} ledger resize-y leading-[40px]`} value={f.message} onChange={set("message")} />)}
              </div>
              <fieldset className="sm:col-span-2">
                <legend className="docket text-slate/80">Preferred contact method</legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {contact.contactMethods.map((m) => (
                    <label key={m} className={`notch-sm flex min-h-11 cursor-pointer items-center gap-2 border px-4 text-sm ${f.contact_method === m ? "border-slate bg-slate text-parchment" : "border-slate/30"}`}>
                      <input type="radio" name="contact_method" value={m} checked={f.contact_method === m} onChange={set("contact_method")} className="sr-only" />{m}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
                <button type="submit" disabled={state === "sending"} className="notch sweep inline-flex min-h-11 items-center gap-2 bg-ink px-6 py-3 font-medium text-parchment disabled:opacity-60">
                  {state === "sending" ? "Filing…" : "Open matter"} <Icon name="arrow" className="h-5 w-5" />
                </button>
                <p className="text-sm text-slate/75">Every engagement begins with an NDA.</p>
              </div>
              {state === "error" && (
                <p role="alert" className="text-sm sm:col-span-2">The form could not be sent just now. <a className="underline" href={mailto}>Email me directly instead</a>.</p>
              )}
            </form>
          )}
        </div>
        <aside className="space-y-8">
          <div className="space-y-3">
            <p className="docket text-mist">Working week</p>
            <p className="flex items-center gap-3 text-parchment"><Icon name="calendar" className="h-5 w-5 shrink-0 text-gold" />{contact.workingWeek}</p>
            <p className="flex items-center gap-3 text-parchment"><Icon name="envelope" className="h-5 w-5 shrink-0 text-gold" />{contact.replyPromise}</p>
          </div>
          <ul className="space-y-1 border-t border-gold-soft">
            <li className="border-b border-gold-soft"><a href={`mailto:${contact.email}`} className="flex min-h-12 items-center gap-3 hover:text-gold"><Icon name="envelope" className="h-5 w-5 text-gold" />{contact.email}</a></li>
            <li className="border-b border-gold-soft"><a href={contact.linkedin} target="_blank" rel="noreferrer" className="flex min-h-12 items-center gap-3 hover:text-gold"><Icon name="external" className="h-5 w-5 text-gold" />LinkedIn</a></li>
          </ul>
          <a href={mailto} className={`${btnPrimary} w-full`}><Icon name="envelope" className="h-5 w-5" /> Prefer email? Write directly</a>
        </aside>
      </div>
    </Section>
  );
}
