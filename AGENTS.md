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

## Site structure
- Shared page chrome (Header, Footer) wraps `<Outlet />` in `src/routes/__root.tsx`; shared sections live in `src/components/site/`. Why: every page keeps one look.
- The three insurance pages render `ProductPage` from a `ProductContent` object in their route file. Why: adding or editing a product is a content change, not a layout change.
- Business contact details and insurance types come from `src/lib/site.ts`. Why: one place to update them.
- Quote requests: `QuoteForm` -> `submitQuoteRequest` (`src/lib/quotes.functions.ts`) -> `quote_requests` table via the admin client, then `notifyOwner`. The table has no public access. Why: leads must be stored before any email is attempted.
- Mascot images are CDN assets referenced by `src/assets/*.asset.json` pointers. Why: keeps media out of the repo.
- Every page top is `PageHero` (photo band + overlapping `QuickQuote` card); `QuickQuote` completes the whole request inside the card (needs, details, confirmation) through `submitQuoteRequest` and never navigates away. Why: the user wants the flow to stay on the page.
- Visual tokens and the `marker` / `btn-sun` utilities live in `src/styles.css`; headings and body share one font token. Why: the look follows the final-expense reference and must stay consistent.
- A product page with `plans` in its `ProductContent` shows detailed plan cards instead of the generic options grid. Why: lines with a fixed product list (life) need coverage, ages and features per plan.
- Legal routes use `LegalPage`, without the quote hero; both quote forms use `ConsentCopy` with new-tab legal links. Why: keep disclosures consistent and preserve unfinished quote details.
- Scroll animation is opt-in via a `data-reveal` attribute (a number staggers a group), driven by `useScrollReveal` in `__root.tsx` using the Web Animations API without mutating React-owned attributes; page-top entrance uses the `enter*` utilities in `src/styles.css`. Why: content stays visible without JS and for reduced-motion visitors, and hydration stays consistent.
- Mascot images are transparent cut-outs (`bear-*-cutout`) rendered through `BearArt` or on a soft disc, never in a framed photo box. Why: the user rejected the boxed teal background.
