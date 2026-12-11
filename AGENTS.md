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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Shared copy (site name, nav, services, method steps) lives in `src/lib/site.ts`; pages import it. Why: one place to rename or reword.
- Header and footer wrap `<Outlet />` in `src/routes/__root.tsx`; each page is its own route file with its own `head()`. Why: crawlable pages and share cards.
- The site is a showcase with no contact form and no stored data; `/contact` only shows contact details, and the `contact_submissions` table is deprecated and unused. Why: the owner chose a brochure site.
- Colors and fonts are tokens in `src/styles.css` (`copper`, `ink`, `paper-deep`, `font-display`); no hard-coded colors in components. Why: one visual system.
- `/diagnostic` calls `getDiagnostic` (`src/lib/diagnostic.functions.ts`), which calls the AI Gateway SDK in `src/lib/diagnostic.server.ts`; `parseDiagnostic` keeps only codes present in `SERVICES`. Nothing is stored. Why: recommendations must stay within the real offer.
- AI Gateway model types live in `src/generated/ai-gateway`; regenerate with `bunx ai-gateway generate --model <slug>` after changing a model, never edit by hand.
- Each palier in `SERVICES` (`src/lib/site.ts`) has a `slug` and `groups` of items; `/services` lists them and `/services/$slug` (`src/routes/services.$slug.tsx`) shows one, with an extra projet level only when a group has a title. Why: the catalogue has two or three levels depending on the palier.
- Service overview photos are mapped by service code in `src/lib/service-photos.ts` and shared by the home and services pages. Why: each palier keeps the same visual identity without changing catalogue data.
- The header's Services entry is a click-to-open list built from `SERVICES` in catalogue order (`src/components/site-header.tsx`), on desktop and in the mobile menu. Why: the owner wants every palier reachable from the header.
