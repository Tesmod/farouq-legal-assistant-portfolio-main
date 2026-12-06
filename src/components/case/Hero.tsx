import { motion } from "framer-motion";
import { profile } from "@/content/siteContent";
import { Docket, EASE, Stamp, btnGhost, btnPrimary } from "./primitives";
import { Icon } from "./Icons";

// PHOTO: put your portrait at src/assets/farouq-photo.jpg — it is detected automatically.
const photos = import.meta.glob<string>("../../assets/farouq-photo.{jpg,jpeg,png,webp}", { eager: true, import: "default" });
const photoUrl = Object.values(photos)[0];

export function PPStamp({ size = 132 }: { size?: number }) {
  return (
    <div style={{ width: size, height: size }} className="grid place-items-center rounded-full border-2 border-gold bg-ink p-1.5 text-gold">
      <div className="grid h-full w-full place-items-center rounded-full border border-gold text-center">
        <div>
          <p className="docket text-[9px] leading-tight">PracticePanther</p>
          <p className="font-display text-lg italic leading-tight">Certified</p>
          <p className="docket text-[9px] leading-tight">Partner</p>
        </div>
      </div>
    </div>
  );
}

export function ClioStamp({ size = 132 }: { size?: number }) {
  return (
    <div style={{ width: size, height: size }} className="grid place-items-center rounded-full border-2 border-gold bg-ink p-1.5 text-gold">
      <div className="grid h-full w-full place-items-center rounded-full border border-gold text-center">
        <div>
          <p className="font-display text-xl italic leading-tight">Clio</p>
          <p className="docket text-[9px] leading-tight">Certified</p>
        </div>
      </div>
    </div>
  );
}

export function MyCaseStamp({ size = 132 }: { size?: number }) {
  return (
    <div style={{ width: size, height: size }} className="grid place-items-center rounded-full border-2 border-gold bg-ink p-1.5 text-gold">
      <div className="grid h-full w-full place-items-center rounded-full border border-gold text-center">
        <div>
          <p className="font-display text-lg italic leading-tight">MyCase</p>
          <p className="docket text-[9px] leading-tight">Certified</p>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const words = ["I", "am", `${profile.firstName}!`];
  return (
    <section id="profile" aria-labelledby="hero-title" className="relative overflow-hidden bg-ink pb-20 pt-16 text-parchment md:pb-28 md:pt-24"
      style={{ backgroundImage: "radial-gradient(ellipse at 70% 40%, var(--deep) 0%, var(--ink) 65%)" }}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-16 hidden w-px bg-gold-soft md:block" />
      {[25, 50, 75].map((t, i) => (
        <motion.div key={t} aria-hidden="true" className="absolute inset-x-0 h-px origin-left bg-gold-soft" style={{ top: `${t}%` }}
          initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.2, ease: EASE, delay: 0.2 + i * 0.15 }} />
      ))}
      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 md:grid-cols-[58fr_42fr] md:items-center md:pl-24 md:pr-32">
        <div>
          <Docket text="FILE 01 / PROFILE" className="mb-8 block text-gold" />
          <div className="mb-6 inline-flex items-center gap-2 border border-gold-soft px-3 py-1.5 notch-sm">
            <span className={`h-2 w-2 rounded-full ${profile.available ? "bg-success pulse-dot" : "bg-mist"}`} />
            <span className="docket text-mist">Status: {profile.available ? profile.statusText : "Fully booked"}</span>
          </div>
          <h1 id="hero-title" className="text-[clamp(2.75rem,6vw+1rem,5.5rem)] tracking-tight">
            <motion.em className="mr-3 inline-block text-gold" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>Hello,</motion.em>
            {words.map((w, i) => (
              <motion.span key={w} className="mr-3 inline-block" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE, delay: 0.12 * (i + 1) }}>{w}</motion.span>
            ))}
          </h1>
          <motion.div aria-hidden="true" className="mt-6 h-px w-40 origin-left bg-gold" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8, ease: EASE, delay: 0.5 }} />
          <p className="mt-6 font-display text-2xl italic text-gold md:text-3xl">{profile.tagline}</p>
          <p className="mt-3 max-w-xl text-lg text-mist">{profile.promise}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#about" className={btnPrimary}>View my file <Icon name="arrow" className="h-5 w-5" /></a>
            <a href="#contact" className={btnGhost}>Get in touch</a>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-sm md:max-w-none">
          <div aria-hidden="true" className="notch absolute inset-0 translate-x-4 translate-y-4 border border-gold" />
          <div className="notch relative aspect-[4/5] overflow-hidden bg-raised">
            {photoUrl ? (
              <img src={photoUrl} alt={profile.photoAlt} fetchPriority="high" width={800} height={1000} className="h-full w-full object-cover" />
            ) : (
              <svg role="img" aria-label={`${profile.photoAlt} (placeholder)`} viewBox="0 0 200 250" className="h-full w-full text-deep">
                <rect width="200" height="250" fill="currentColor" />
                <circle cx="100" cy="95" r="38" fill="var(--raised)" />
                <path d="M30 250c0-50 32-80 70-80s70 30 70 80z" fill="var(--raised)" />
                <text x="100" y="236" textAnchor="middle" fill="var(--mist)" fontSize="8" fontFamily="monospace">PHOTO · src/assets/farouq-photo.jpg</text>
              </svg>
            )}
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/4 bg-ink/50" style={{ maskImage: "linear-gradient(to top, black, transparent)" }} />
          </div>
          <Stamp rotate={-6} className="absolute -bottom-8 -left-6 md:-left-12"><PPStamp /></Stamp>
          <Stamp rotate={5} className="absolute -bottom-8 -right-4 md:-right-10"><ClioStamp size={112} /></Stamp>
        </div>
      </div>
    </section>
  );
}
