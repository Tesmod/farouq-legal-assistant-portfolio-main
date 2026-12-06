import { useEffect, useState } from "react";

export const NAV = [
  { id: "profile", num: "01", label: "Profile" },
  { id: "credentials", num: "02", label: "Credentials" },
  { id: "experience", num: "03", label: "Experience" },
  { id: "exhibits", num: "04", label: "Exhibits" },
  { id: "testimony", num: "05", label: "Testimony" },
  { id: "contact", num: "06", label: "Contact" },
];
// Sections that belong to a tab without having their own.
const ALIAS: Record<string, string> = { about: "profile", services: "credentials", process: "testimony" };

export function IndexTabs() {
  const [active, setActive] = useState("profile");
  useEffect(() => {
    const ids = [...NAV.map((n) => n.id), ...Object.keys(ALIAS)];
    const obs = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setActive(ALIAS[e.target.id] ?? e.target.id);
    }, { rootMargin: "-45% 0px -50% 0px" });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <nav aria-label="File index" className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-1.5 md:flex">
        {NAV.map((n) => {
          const on = active === n.id;
          return (
            <a key={n.id} href={`#${n.id}`} aria-current={on ? "true" : undefined}
              className={`notch-sm group flex min-h-11 w-28 items-center gap-2 border border-r-0 py-2 pl-3 transition-transform duration-300 hover:-translate-x-2 ${on ? "-translate-x-2 border-gold bg-gold text-ink" : "border-gold-soft bg-deep text-mist"}`}>
              <span className="docket text-[10px]">{n.num}</span>
              <span className="text-xs">{n.label}</span>
            </a>
          );
        })}
      </nav>
      <nav aria-label="File index" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-6 border-t border-gold-soft bg-ink/95 backdrop-blur-sm md:hidden">
        {NAV.map((n) => {
          const on = active === n.id;
          return (
            <a key={n.id} href={`#${n.id}`} aria-current={on ? "true" : undefined}
              className={`flex min-h-14 flex-col items-center justify-center gap-0.5 border-t-2 ${on ? "border-gold text-gold" : "border-transparent text-mist"}`}>
              <span className="docket text-[10px]">{n.num}</span>
              <span className="text-[10px] leading-none">{n.label.slice(0, 7)}</span>
            </a>
          );
        })}
      </nav>
    </>
  );
}
