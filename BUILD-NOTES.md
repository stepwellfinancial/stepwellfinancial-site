# Site polish, 10 Dec 2026 (branch site-polish-2026-12-10, from origin/main 6a155ad)

Written UNRUN. Nothing was served, rendered, tested or pushed. Quinn reads before any run.

## Files changed
- 35 HTML pages under site/ (every page except none; all had at least the disclaimer lines, footer or nav changes).
- site/main.css (all new CSS), site/app/app-concept.css (listed items only: app nav, skip link).
- site/options-calculator/option-modeler/modeler.js, site/retirement-analysis/ra-ui.js, site/rmd-calculator/rmd-tables.js (disclaimer text only; none is hash-checked).
- Untouched and byte-identical: app.js, calc.js, styles.css, scenario.js, saved.js, money-flow.js, money-flow.css, money-flow-calc.js and both .sha256 files.

## Item 1: disclaimer removal
- Removed every "Not financial advice" and "For education only, not financial advice." sentence. Footers now read "Money education and free tools." plus the unchanged "No cookies, no tracking." line. Privacy page footer only; nothing else there touched.
- rmd-tables.js: "This is not tax or legal advice either." became "This is not tax or legal advice." so it still reads right.
- ra-ui.js: removed the EDU_LINE constant and its two uses (retirement analysis forms and cards). The .ra-edu-line rules in ra.css are now unused; left alone. If a test expects that line, it will need updating.
- modeler.js: removed the line it added under the option modeler box.
- NOT DONE: money-flow.js is hash-checked and holds the sentence 3 times (lines 96, 105, 109). The home page "How it fits together" diagram therefore still shows it. Needs a change in the shared source and new hashes (money-flow.sha256, and the app copy).
- Marlow's addition (10 Dec, Ernie's 26 Nov rule 11.11): "For education only." removal. Every occurrence in the 35 pages and the three non-hashed JS files was already inside the removed "For education only, not financial advice." sentences; a search for "for education only" now finds nothing outside money-flow.js (same 3 lines, hash-checked, not touched, to be reported).
- Left on purpose: "We do not give financial advice, and nothing on this page is advice to buy, sell or use any option. This tool is also not investment advice..." (notice block on options pages). It is a different sentence from the listed phrases; Marlow or Ernie to say if it goes too.

## Item 2: SEO
- One footer list on every page that has the footer (33 pages): Compound interest, Savings, APY, With inflation, Rule of 72, RMD, Retirement analysis, Option modeler. The Learn list also is the same everywhere (formula, Options basics). The "Compound interest" link keeps each page's current destination (the 24 links to /compound-interest-calculator/ stay, the others keep thecompoundcalc.com), per Marlow. aria-current set from the page path.
- Options hub: title "Options payoff calculator and guides | Stepwell Financial", new description, H1 "Options payoff calculator and guides", breadcrumb and its JSON-LD say "Options calculator". Learn index: title "Options basics: calls, puts, spreads | Stepwell Financial", new description, H1 "Options basics". Both keep the sentence "Not advice to buy, sell or use any option." (an "advice" disclaimer, not the removed phrase).
- BreadcrumbList JSON-LD on the 18 learn pages and the learn index (19), same form as the existing live pages; a data block, so CSP script-src is not engaged. Visible breadcrumb label on the learn pages changed from "Option modeler" to "Options calculator" so it matches the JSON-LD.
- /compound-interest-calculator/: noindex unchanged. og:url was the other domain; now its own URL.
- Also added "Options basics" to the home Guides list (audit item 7); not asked for explicitly, easy to drop.

## Item 4: design
- .mf-title: serif rule plus font-size clamp(24px,3vw,32px) in main.css.
- Nav "Calculators": now /#calculators on every page, and #calculators on home. The home "Calculators" h2 got id="calculators"; the footer heading id is now "footer-calculators" on all pages.
- Home hero cards: h3 became p.card-title, section became div, container got role="group". Styled by .card .card-title (same look). Order is now h1, h2.
- App page: the rule hiding the nav under 860px is removed in app-concept.css (two places) and the links wrap as a second row of 44px links; "See what's inside" stays visible; skip link added; [id] scroll-margin-top 80px.
- "Open the app": thin green pill in main.css.
- Grown-ups: logo is now a link to /, and a "Back to Stepwell Financial" line is added under the questions. Header has no nav (page is noindex, nofollow).

## Item 5
- (a) No-JS: nav takes a full row under 600px, descriptor hidden under 480px, skip link is more visible on focus. Skip targets were already valid on every page.
- (b) Next-step cards (3 per page, "Next steps" or "Keep learning") on the 8 calculators, the formula page and the 18 learn pages; styled in main.css, placed after the content and outside the calculator block. Print is an @media print block in main.css (white page, hides header, breadcrumb, footer lists, cards; only colour tokens are reset).
- New cards link only to on-site pages; none to the noindex compound page.

## Not done
- money-flow.js disclaimers (above). "Remember my numbers", counters and analytics: not built, as ruled. No search-data checks, since nothing was run. Items 3 and 6 belong to the other site.
- Not done from the reports because not listed: learn-page title and description rewrites, og tags on learn pages, dead CSS cleanup, flat band, card radii, bars, background-attachment.
- Risks to check by eye: the pill and nav wrap at 360px; the print block (unviewed); the app header at 860px and below.
