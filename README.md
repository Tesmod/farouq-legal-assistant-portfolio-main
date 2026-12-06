# Farouq Legal Assistant Portfolio

BUILD A PREMIUM, ORIGINAL PORTFOLIO WEBSITE FOR A LEGAL VIRTUAL ASSISTANT

## 1. PROJECT BRIEF

I am Farouq, a remote Legal Virtual Assistant / Executive Assistant. I support attorneys, judges, and paralegals in Europe. This website is my portfolio. Its single job is to convince a European legal professional, within about 60 seconds of scrolling, that I am organized, discreet, dependable, and technically competent enough to hire without further deliberation.

Core message: "Organized. Discreet. Dependable. I keep your cases moving and your practice running smoothly."

Audience: European solicitors, barristers, notaries, in-house counsel, judges' chambers staff, and paralegals. They are busy, detail-obsessed, risk-averse, and allergic to flashy, gimmicky design. The site must feel like a trusted professional's well-kept office: calm, precise, confident, never loud.

## 2. TECH STACK AND CODE STRUCTURE

- React + Vite + TypeScript + Tailwind CSS + shadcn/ui as the base, with Framer Motion for animation.
- Put ALL editable copy (bio, organizations, testimonials, samples, certifications, contact details, availability) in ONE file: `src/content/siteContent.ts`, with clear comments, so I can edit text without touching components.
- Put images in `src/assets/`. Put downloadable sample PDFs in `public/samples/`.
- Fully typed, componentized, one component per section, clean folder structure.
- Add SEO: title, meta description, Open Graph tags, semantic HTML5 landmarks, and a favicon built from my "F" monogram.

## 3. ORIGINAL DESIGN CONCEPT: "THE CASE FILE"

Do NOT use a generic template look: no centered hero with gradient blobs, no three-card feature grids, no stock icon packs, no glassmorphism clichés, no purple/blue AI gradients. The design must feel authored and unmistakably tied to legal work.

Concept: the entire site is a beautifully designed digital CASE FILE about me. Visitors are "reviewing my file" to decide on the hire.

Signature design devices (use consistently):
1. DOCKET NUMBERS: every section has a small monospaced docket label in the margin, e.g. "FILE 01 / PROFILE", "FILE 02 / CREDENTIALS", "FILE 03 / EXPERIENCE", "FILE 04 / EXHIBITS", "FILE 05 / TESTIMONY", "FILE 06 / CONTACT".
2. THE NOTCHED CORNER: a signature shape language. Cards, buttons, image frames, and badges have ONE clipped (diagonal-cut) top-right corner, like a folded document corner. Use CSS `clip-path` for this. All other corners stay sharp or have a very small 2px radius. Apply this motif everywhere for a distinctive identity.
3. LEDGER RULES: thin horizontal hairlines (1px, low-contrast gold) running across sections like ledger or legal-pad lines, with a faint vertical "margin line" about 64px from the left on desktop, as on legal paper.
4. MARGINALIA: small italic serif annotations in the margin next to key items, like handwritten notes in a case file (e.g., "Reviewed.", "Verified.", "Handled with discretion."). Hide them on mobile or move them inline.
5. STAMPS: certification and status marks are designed as circular or rectangular "seals/stamps" with a double-ring border and slightly rotated (-3° to 3°), with a subtle stamp-in animation (scale from 1.15 to 1 with opacity fade) when they scroll into view.
6. INDEX TABS: the navigation is a vertical stack of file-folder-style index tabs on the right edge on desktop (each with its docket number), and collapses to a bottom tab bar or a slide-in menu on mobile. Do NOT build a standard top navbar with a logo on the left and links on the right.

## 4. COLOR SYSTEM (STRICT, CONSISTENT)

Define as CSS variables / Tailwind theme tokens and use ONLY these:
- Ink Navy (primary background): #0B1F3A
- Deep Navy (alternate section background): #12305A
- Raised Navy (cards on navy): #1B4073
- Gold (single accent): #C9A961
- Gold Soft (hover/lines at low opacity): rgba(201,169,97,0.25)
- Parchment (light section background and text on navy): #F5F1E8
- Mist (secondary text on navy): #C9D2E0
- Slate Ink (text on parchment): #1A2433
- Success Green (only for "Certified" status): #3F8F6B

Rhythm: alternate between Ink Navy sections and Parchment sections so the page feels like turning between a dark cover and light pages. Gold is used sparingly: lines, key words, stamps, buttons, focus states. Never use gradients except one extremely subtle radial vignette on the hero. Maintain WCAG AA contrast everywhere.

## 5. TYPOGRAPHY

- Display / headings: "Newsreader" (Google Fonts), with italic used for emphasis words (e.g., the italic gold "Hello,").
- Body / UI: "Instrument Sans".
- Docket labels and small data: "IBM Plex Mono", uppercase, letter-spacing 0.12em, 11-12px.
- Fluid type scale using clamp(). Hero headline is large and confident; body text 16-18px with 1.7 line height.

## 6. CUSTOM ICONS (ORIGINAL, NOT FROM A LIBRARY)

Do NOT use Lucide, Heroicons, Font Awesome, or any stock set. Hand-draw a small set of inline SVG icons as React components, all on a 24x24 grid, 1.5px stroke, square line caps, and each containing the same notched-corner motif so they feel like one family. Needed icons: calendar and deadlines, document and drafting, folder and case management, clock and time tracking, envelope and correspondence, shield and confidentiality, gavel-free "scales" (draw an original, abstract balance made of two offset rectangles and a line, not the cliché scales emoji), globe and time-zone, check-seal, quote mark, arrow, download, and external link. Animate them lightly on hover (stroke-dashoffset draw-in).

## 7. PAGE STRUCTURE AND SECTIONS

Single-page scrolling site with smooth anchor navigation. Build these sections in order:

### HERO ("FILE 01 / PROFILE")
- Asymmetric split layout: text on the left (about 58%), my photo on the right in a notched-corner frame with a thin gold offset outline behind it, as if the photo is clipped to the file.
- Headline: "*Hello,* I am Farouq!" (italic gold "Hello,"), thin gold rule beneath.
- Gold line: "Organized. Discreet. Dependable." Below it: "I keep your cases moving and your practice running smoothly."
- Primary button "View my file" (gold fill, navy text, notched corner) scrolls to the next section. Secondary ghost button "Get in touch".
- A small "Status" chip with a pulsing dot: "Available for new engagements" (editable in content file).
- A small time-zone strip: "Abuja (WAT, UTC+1) – 0 to 1 hour from most of Europe", with a tiny visual showing overlap with CET business hours.
- The PracticePanther Certified Partner stamp sits near the photo, rotated slightly, with the stamp-in animation.
- PHOTO: use a clearly marked placeholder at `src/assets/farouq-photo.jpg` with a tasteful silhouette fallback and a code comment telling me exactly where to replace it. Photo should have object-fit cover, a subtle navy overlay on the bottom edge, and lazy-load handling.

### ABOUT ("FILE 01 / PROFILE", continued, parchment background)
- A short, human, confident bio (3 short paragraphs, placeholder copy in my voice that I can edit): who I am, the kind of legal work I support, how I work.
- A "Quick facts" ledger: Role, Based in, Working hours, Languages, Response time, Tools. Rendered as ruled ledger rows with monospaced labels.
- A "How I protect your confidentiality" mini-panel with the custom shield icon: NDA-ready, GDPR-aware handling of client data, secure file sharing, no data stored on personal devices, and similar points (editable).

### CREDENTIALS ("FILE 02 / CREDENTIALS")
- PracticePanther: a large, proud "Certified Partner" stamp/seal with status "Certified" (green check-seal), the certification name, and a short line about what I can do in PracticePanther (matters, billing, time entries, client portals, workflows). Include a placeholder for a "Verify credential" link.
- Clio: a stamp/card with status "In Progress" using a gold progress indicator (placeholder 60%) and the label "Clio Certification – In progress, expected [MONTH YEAR]". Be honest and transparent: it must NEVER look like I am already certified. Style it as a "pending seal" with a dashed border.
- Beneath, a "Tools I work in" strip with text-based tool chips (no third-party logos): PracticePanther, Clio (learning), Microsoft 365, Google Workspace, Zoom, Teams, DocuSign, Adobe Acrobat, Calendly, Slack, [ADD MORE].

### SERVICES (compact, inside Credentials or just after)
Six items, each with a custom icon and a one-line outcome, not a feature: Calendar and deadline management, Document drafting and formatting, Case and matter management, Client intake and correspondence, Time tracking and billing support, Research and file organization.

### EXPERIENCE ("FILE 03 / EXPERIENCE": ORGANIZATIONS I'VE WORKED WITH)
- A horizontally arranged "registry" of organizations. Each entry is a notched card with: organization name (text-based wordmark styling, NOT a logo requirement), type (law firm, chambers, NGO, corporate legal department), country, years, my role, and 2-3 outcome bullets with numbers where possible (e.g., "Cut scheduling conflicts by 40%").
- Use a vertical "case timeline" on mobile and a staggered two-column layout on desktop with ledger rules between rows.
- Provide 4 placeholder organizations clearly marked as "[REPLACE]" and a note that names can be anonymized as "Mid-size UK litigation firm" if confidentiality requires.

### SAMPLE WORK ("FILE 04 / EXHIBITS")
- Present sample works as "Exhibits" labeled "Exhibit A, B, C...". Each is a document-style card with a stylized paper preview (a CSS-drawn page with redaction bars over sensitive text), title, category tag (Correspondence, Contract draft, Case summary, Calendar and docket, Client intake form, Research memo), short description of what I did, and tools used.
- Clicking opens an accessible modal with a larger preview and a "Download PDF" button pointing to `public/samples/[file].pdf`. If no file exists, show a "Request full sample on enquiry" state.
- Include a filter bar by category with smooth layout animation (Framer Motion `layout`).
- Add a visible line: "All samples are anonymized and used with permission."

### TESTIMONIALS ("FILE 05 / TESTIMONY")
- Present as "Witness statements": each testimonial in a notched card with a large custom quote mark, the quote, name, title, organization, country, and a small "Verified" seal.
- Desktop: a staggered masonry of 3-4 cards. Mobile: a swipeable carousel with dot indicators.
- A key "result" line pulled out of each testimonial in gold. Provide 4 placeholder testimonials marked [REPLACE].

### HOW I WORK (short, optional but recommended)
A 4-step horizontal "case progression" line: Discovery call, Onboarding and NDA, Trial week, Ongoing support. Each step has a docket-style number and one sentence. This lowers the hiring risk in the visitor's mind.

### CONTACT ("FILE 06 / CONTACT")
- Heading: "Open a new matter." Sub: "Tell me what you need handled and I'll reply within 24 hours."
- A contact form styled like an intake sheet with ledger-line inputs: Name, Email, Firm/Organization, Country, Type of support needed (select), Message, and a preferred contact method. Include client-side validation with inline errors, a loading state on submit, and a success state that looks like a stamped "Received" seal.
- Wire the form to a Lovable-compatible backend (Supabase edge function or email service) and add a `mailto:` fallback. Add a honeypot field for spam.
- Beside the form: email, LinkedIn, phone/WhatsApp placeholders, a "Book a 15-minute call" button (Calendly link placeholder), the time-zone clock showing my current local time live, and my availability.

### FOOTER
Monogram "F" seal, short line "Organized. Discreet. Dependable.", quick links, copyright, and a confidentiality note: "Every engagement begins with an NDA."

## 8. MOTION AND INTERACTION

- Smooth scrolling and gentle scroll-triggered reveals: fade and rise 16px, 500-700ms, easing cubic-bezier(0.22, 1, 0.36, 1), staggered by 80ms.
- Hero: headline words reveal in sequence; the ledger rules draw in left to right; the stamp thumps in.
- Section transitions: the docket label types in with a subtle monospace typing effect.
- Hover states: notched cards lift 4px with the gold hairline brightening; buttons get a gold underline sweep.
- Index-tab navigation highlights the active section based on scroll position (IntersectionObserver) and tabs slide out slightly on hover.
- Respect `prefers-reduced-motion`: disable all non-essential animation.
- No autoplaying sound, no parallax that causes motion sickness, no layout shift.

## 9. RESPONSIVENESS AND QUALITY

- Mobile-first. Test at 360px, 768px, 1024px, 1440px, and 1920px. No horizontal scroll at any width.
- Touch targets at least 44px. Mobile navigation as a bottom tab bar or a slide-in file-index menu.
- Images responsive with proper aspect ratios and lazy loading. Fonts preloaded with `font-display: swap`.
- Accessibility: semantic landmarks, visible focus rings in gold, alt text, ARIA labels on icon-only buttons, keyboard-navigable modals and carousels, skip-to-content link.
- Lighthouse targets: 90+ on Performance, Accessibility, Best Practices, and SEO.

## 10. TONE OF COPY

Write all placeholder copy in a calm, precise, professional first-person voice. Short sentences. Concrete outcomes over adjectives. No buzzwords like "passionate", "rockstar", "synergy", or "go-getter". Reflect European professional expectations: formal but warm, punctual, discreet, and GDPR-aware.

## 11. FINAL CHECKLIST FOR YOU (LOVABLE)

Before finishing, confirm that:
- The design uses the Case File concept with docket numbers, notched corners, ledger rules, marginalia, stamps, and index-tab navigation.
- Only the defined color palette and fonts are used.
- All icons are custom inline SVGs, not from a library.
- PracticePanther is shown as Certified and Clio is shown honestly as In Progress.
- All editable content lives in `src/content/siteContent.ts`.
- The photo placeholder, sample PDFs, and testimonial placeholders are clearly marked so I can swap them quickly.
- The site looks excellent and works smoothly on mobile, tablet, and desktop.

Start by generating the complete site with all sections, then summarize what I need to replace to make it mine.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/0e37f966-1c64-4491-90e4-8a0adfd08ac6).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
