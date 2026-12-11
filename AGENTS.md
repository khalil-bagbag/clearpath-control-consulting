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

- Every interface text lives in `src/lib/copy.ts`, once per language (`COPY.fr`, `COPY.en`, same shape); the catalogue lives in `src/lib/site.ts` (French) and `src/lib/services.en.ts` (English), read through `getServices(locale)`. Why: one place to reword, and no page can miss a language.
- Header and footer wrap `<Outlet />` in `src/routes/__root.tsx`; each page is a thin route file with its own `head()` that renders a shared component from `src/components/pages/`. Why: crawlable pages and share cards, one page body for both languages.
- The site is a showcase with no contact form and no stored data; `/contact` only shows contact details, and the `contact_submissions` table is deprecated and unused. Why: the owner chose a brochure site.
- Colors are tokens in `src/styles.css` (`copper`, `ink`, `paper-deep`); no hard-coded colors in components. The whole site uses one typeface (`--font-sans`; `font-display` and `font-mono` resolve to it), upright only, with size and weight as the only variation, and plain backgrounds with no pattern. Why: the owner wants one writing style and a clean white look.
- `/diagnostic` calls `getDiagnostic` (`src/lib/diagnostic.functions.ts`), which calls the AI Gateway SDK in `src/lib/diagnostic.server.ts`; `parseDiagnostic` keeps only codes present in `SERVICES`. Nothing is stored. Why: recommendations must stay within the real offer.
- The diagnostic form requires company, e-mail and phone (`diagnosticInputSchema`, validated in the browser and again in `getDiagnostic`); phone countries and validation come from `libphonenumber-js` through `src/lib/phone.ts`. Why: the owner wants to know who ran each diagnostic, with numbers from any country.
- Diagnostic classification evaluates every catalogue pillar and the page highlights every returned code, without truncation; unused explanatory model fields remain empty. Why: cross-functional needs must retain all relevant matches without detailed problem analysis.
- Diagnostic drafts and successful results live only in the per-language React Query memory cache with infinite garbage-collection time (`diagnostic-session.ts`); Contact reads the same cache for its return link. Never persist them to browser storage or a database. Why: visitors can return to their completed diagnostic during the visit without storing personal information.
- AI Gateway model types live in `src/generated/ai-gateway`; regenerate with `bunx ai-gateway generate --model <slug>` after changing a model, never edit by hand.
- Each palier has a `slug` per language and `groups` of items; the list page shows them and the `$slug` route shows one, with an extra projet level only when a group has a title; `?item=<n>` opens the nth sub-category. Why: the catalogue has two or three levels depending on the palier.
- Service overview photos are mapped by service code in `src/lib/service-photos.ts` and shared by the home and services pages. Why: each palier keeps the same visual identity without changing catalogue data.
- The header's Services entry lists `getServices(locale)` in catalogue order with each palier's sub-categories (`subEntries`) and, for a palier split into projets, a third level with each projet's prestations: beside the list on pointer hover on desktop, unfolded on tap in the mobile menu (`src/components/site-header.tsx`). Why: the owner wants sub-categories reachable from the header, on phones too.

- French pages have no URL prefix and English pages live under `/en` as separate route files (`src/routes/en.*.tsx`); `PATHS`, `parsePath` and `useLocale` in `src/lib/i18n.ts` derive the language from the URL, and in-app links go through `PageLink`/`ServiceLink` (`src/components/locale-link.tsx`). Why: both languages are crawlable and a visitor stays in the language they chose.
- `getDiagnostic` takes the page language and answers in it; both catalogues must keep the same codes and structure (`src/test/i18n.test.ts`). Why: recommendations and the language switch map paliers by code.
- The logo is the drawn EXIVAL name with CONSULTING beneath it in the accent token in `src/components/logo.tsx` (letters in `currentColor`, V in the accent token; `onDark` on dark backgrounds), and `public/favicon.svg` is its V; the name's meaning and slogan (`NAME_LETTERS`, `SLOGAN` in `src/lib/site.ts`) render through `src/components/name-meaning.tsx`. Why: one logo and one statement of the identity everywhere.
