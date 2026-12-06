import { footer, profile } from "@/content/siteContent";
import { NAV } from "./IndexTabs";

export function Footer() {
  return (
    <footer className="border-t border-gold-soft bg-ink px-5 pb-28 pt-14 text-mist md:pb-14 md:pl-24 md:pr-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div className="flex items-center gap-4">
          <span className="grid h-14 w-14 place-items-center rounded-full border-2 border-gold p-0.5"><span className="grid h-full w-full place-items-center rounded-full border border-gold font-display text-2xl italic text-gold">F</span></span>
          <div><p className="font-display text-lg text-parchment">{profile.fullName}</p><p className="text-sm">{profile.tagline}</p></div>
        </div>
        <nav aria-label="Footer"><ul className="flex flex-wrap gap-x-5">
          {NAV.map((n) => <li key={n.id}><a href={`#${n.id}`} className="inline-flex min-h-11 items-center text-sm hover:text-gold">{n.label}</a></li>)}
        </ul></nav>
      </div>
      <div className="mx-auto mt-10 flex max-w-6xl flex-col gap-2 border-t border-gold-soft pt-6 text-sm sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {profile.fullName}. All rights reserved.</p>
        <p className="font-display italic text-gold">{footer.note}</p>
      </div>
    </footer>
  );
}
