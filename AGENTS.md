<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- All visitor-facing copy lives in `src/content/siteContent.ts`; components only read from it. Why: the owner edits text without touching components.
- Page sections live in `src/components/case/`, one file per section, assembled in `src/routes/index.tsx` as a single scrolling page. Why: brief asks for a one-page "case file".
- Icons are hand-drawn inline SVGs in `src/components/case/Icons.tsx`; no icon libraries. Why: brand requirement.
- Colours come only from the Case File tokens in `src/styles.css` (ink, deep, raised, gold, gold-soft, parchment, mist, slate, success). Why: strict palette.
- Contact form inserts into `contact_submissions` from the browser (insert-only policy, no reads). Why: simple storage with no public read access.
- Hero photo is auto-detected from `src/assets/farouq-photo.*` via import.meta.glob, with an SVG silhouette fallback. Why: swap by dropping a file in.
