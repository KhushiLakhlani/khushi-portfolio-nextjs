# Design tools report: Astryx, Hallmark, Hairline, unslop, 21st.dev Magic MCP

*Research only. Nothing was installed or configured. Researched 16 Dec 2026 from each tool's official site, README and SKILL.md files. Star counts and versions are as shown on those pages that day. Where a source doesn't say something, this report says **not documented** instead of guessing.*

---

## 0. Your site today (the baseline every tool is judged against)

| What | What the repo has now |
|---|---|
| Framework | Next.js 16.1.1 (App Router, Turbopack), React 19.2.3, **plain JavaScript** (no TypeScript) |
| Styling | **Mostly inline styles**: about 175 `style={{…}}` blocks, plus shared style objects in `src/components/styles.js`. Tailwind v4 is installed but barely used (7 `className` uses). No CSS Modules. |
| Design tokens | CSS variables in `src/app/globals.css` (`--bg`, `--text-primary`, `--accent-pink`…), with a light theme under `[data-theme="light"]`, switched by `ThemeProvider.js`. |
| Fonts | Plus Jakarta Sans and Space Grotesk from Google Fonts (CSS `@import`) |
| Components | 16 small hand-written components (Hero, Projects, Experience, GlassCard, Testimonials…) |
| Animation | **No animation libraries.** A custom `ScrollReveal` (IntersectionObserver), a canvas `StarBackground`, the typewriter in `Hero.js`, and CSS keyframes |
| Dependencies | Very lean: `next`, `react`, `react-dom`, `@vercel/analytics` |

Two of these tools are anti-"AI-look" checkers, so it's worth knowing that your current design already uses several patterns they explicitly flag:
- a pink → purple → blue gradient, including gradient text;
- an uppercase, letter-spaced "eyebrow" label above nearly every heading (11 places);
- `transition: all` (12 places);
- glass cards nested inside sections;
- meta lines joined with "·";
- links with a glued "→".

So a redesign guided by them would change the site's current look, not just polish it.

---

## 1. Each tool in plain English

### Astryx (Meta's design system)
- **What it is:**
  - A complete React design system from Meta: pre-built CSS, a set of themes, and typed React components.
  - Meta says it grew inside the company over eight years.
  - It also gives AI agents a way to work with it: an MCP server (hosted or local), a global skill, and a CLI that writes an agent guide into `AGENTS.md`/`CLAUDE.md`.
- **Best at:** building **app-style interfaces** quickly and consistently: buttons, dialogs, dropdowns, date inputs, tabs, side navs, templates. The homepage says "over 200 components" and the README says "150+"; the sources disagree.
- **Theming:**
  - Seven ready-made themes: neutral, butter, chocolate, gothic (dark only), matcha, stone and y2k.
  - You can make custom themes with `defineTheme`, including palettes generated from seed colours.
  - Tokens are CSS custom properties. Dark mode uses light/dark value pairs.
- **Not good at, or watch out for:**
  - It's built for product UIs, not editorial or portfolio pages.
  - Pop-up components (tooltips, popovers, dropdowns) rely on CSS anchor positioning. Full quality needs very recent browsers, such as Safari 26+. Older ones work with layout compromises.
  - Its docs warn not to use *runtime* themes in production server-rendered apps, because the page flashes during hydration.
  - Themes don't load fonts.
  - A "not for" list is not documented.
- **Requirements:**
  - React 19+ (you have it).
  - **StyleX is a required peer dependency.**
  - Using its components needs no build plugin. Writing your own StyleX styles in Next.js needs Babel and PostCSS plugins.
  - There is a Tailwind v4 bridge, but it changes Tailwind defaults like `rounded-lg` and `shadow-md`, and needs a specific CSS layer order.
  - Its CLI needs Node 22.13+.
- **Maturity:** labelled **"Currently in Beta"**; version 0.7.x; about 36.5k stars, 350 open issues, 579 open PRs; MIT licence. Last commit date: not captured. Some packages (charts, vega) are canary-only.
- **Cost:** free (MIT).
- **What it would add to your site:** a polished, consistent component kit and theme switching. But your site has almost no "app" UI: no forms, dialogs or menus beyond the mobile nav. You'd mostly be paying the cost of a big system to restyle cards and buttons.

### Hallmark (anti-AI-slop design skill, Nutlope / Together AI)
- **What it is:**
  - An agent skill for Claude Code, Codex, Cursor and OpenCode that designs pages which "refuse to look AI-generated".
  - Installed with `npx skills add nutlope/hallmark` (add `-g` for every project) or as a Claude Code plugin. Invoked with `/hallmark …`.
- **What it does:**
  1. Reads your project: framework, Tailwind config, tokens, fonts and motion libraries.
  2. Asks once about audience and tone.
  3. Picks ("deals") one of **50 themes**, or runs in **custom** mode with no theme.
  4. Builds the hero first, then the rest of the page.
  5. Finishes with its own linter (`sloplint`) and a fresh-context review.
- **Output:**
  - It writes **self-contained HTML and CSS**, plus `tokens.css` and `base.css`.
  - All colours and fonts must go through tokens.
  - Themes set palette, type, surfaces and texture, but not layout. Layout comes from 21 layout structures in its reference files.
- **Best at:**
  - Giving a page a distinct direction.
  - A strict "don't" list: no eyebrow labels on every heading, no purple-blue gradient, no card inside a card, no emoji icons, no `transition: all`, no invented metrics or testimonials, and a hero that fits 1280×800.
  - Animation rules: animate only transform and opacity, include a reduced-motion fallback, at most one reveal effect.
- **Not good at, or watch out for:**
  - It outputs plain HTML/CSS, not React components. Whether its redesign mode edits React/JSX files directly is **not documented**, so expect to translate its output into your components.
  - It only redesigns existing pages when you explicitly name Hallmark.
  - Browser-based checks need `puppeteer-core` and Chrome.
  - An optional "comp" step that generates images needs a `TOGETHER_API_KEY`. Together pricing isn't stated.
- **Maturity:** about 70.9k stars, version 2.0.0 (in SKILL.md), MIT. Last commit date: not captured. No tagged releases.
- **Cost:** the skill is free. The optional comp step uses a paid Together API key (pricing not documented).
- **What it would add to your site:**
  - A real design direction and a clean token file.
  - A built-in guard against the generic look recruiters now recognise.
  - Its "never invent metrics or testimonials" rule matches the rules you already set.

### Hairline (line-figure illustrations, lucasmarkes)
- **What it is:**
  - Two things in one. First, an **npm package of 33 isometric line figures** that react to the mouse (React components via `@lucasmarkes/hairline/react`, or plain DOM).
  - Second, **two agent skills**: `/hairline-create` makes a new figure and `/hairline-adopt` converts an existing SVG.
  - The README doesn't use the phrase "stroke-only". It describes figures built from rounded solids drawn in a single stroke.
- **Best at:** distinctive, consistent technical illustrations, for example a small figure per project card instead of stock icons.
- **Styling:**
  - Six CSS variables control colour and stroke width.
  - Its `theme: "auto"` setting follows a `data-theme="dark"` attribute, which **already matches how your site switches themes**.
  - Figures keep a 5:4 shape and fill their container's width.
- **Not good at, or watch out for:**
  - The figure "plates" are filled, not transparent, so the plate colour must match the background behind it. That's awkward on your current translucent glass cards.
  - Figures need the browser: Server Components render an empty box, so they must sit in a client component.
  - The skills run Node scripts, and the preview script **installs `playwright-core`** the first time.
  - The skill output is a standalone HTML file, so you'd add figures to the site through the npm package.
- **Maturity:** about 5k stars, 197 commits, 2 open issues, MIT. Last commit date and version number: not captured.
- **Cost:** free (MIT). Sponsorship is optional.
- **What it would add to your site:** a signature visual for the Projects section and possibly the hero. The package has **no dependencies**, so the size cost is small but not zero: it runs one animation loop per page, and you already run one for the star canvas.

### unslop (UI design linter + MCP server, avivgerz-hue)
- **What it is:**
  - A **linter** for React, Next.js and Tailwind UI code, with **72 rules** in 7 groups: colour/contrast, typography, layout, surfaces, copy, interaction/motion and token architecture.
  - It gives a design score and a fix plan.
  - It comes as a CLI (`npx -y unslop-mcp …`), an MCP server and an agent skill.
- **Best at:** an independent, repeatable check. It flags purple/pink gradients, nested cards, `transition: all`, clickable `div`s, missing reduced-motion and contrast (WCAG AA/AAA). It reads source files, and can also read a live page's CSS with `extract`.
- **Also includes:**
  - **10 design presets**, including `linear-precision`, `swiss-editorial`, `vercel-monochrome` and `fintech-institutional`.
  - **Token export**, written to a file you name, in Tailwind v4, Tailwind v3, plain CSS or W3C JSON formats.
- **Not good at, or watch out for:**
  - Its own README says static analysis "never replaces rendered verification": keyboard use, responsive layout and real contrast still need checking by hand.
  - It doesn't document automatically fixing files. The agent applies its plan.
  - `init` **writes into several files**: `CLAUDE.md`, `.mcp.json`, skill files and Cursor/Windsurf rule files. It says it does this "merge-safely", using marked sections.
  - Whether `export-tokens` overwrites an existing file is not documented.
  - Support for inline-style-heavy code like yours: the extractor reads inline styles, but how well the *audit* handles inline style objects is **not documented**.
- **Maturity:** **young and small**: about 90 stars, 21 commits, version 2.1.x (the README says 2.1.1, `package.json` says 2.1.2), MIT. The README warns the npm version "may lag behind main". Last commit date: not captured.
- **Cost:** free (MIT). No API keys mentioned. Network use is only documented for `extract <url>`.
- **What it would add to your site:** a cheap second opinion and a score you can rerun after each change. On today's code it would immediately flag the gradients, the 12 `transition: all` uses and the nested glass cards.

### 21st.dev Magic MCP (now called "21st MCP")
- **What it is:**
  - A **hosted** MCP server that lets your coding agent search 21st.dev's community component catalog and generate UI components.
  - Installed with `npx @21st-dev/cli@latest init --client claude`, or by adding the server URL by hand. You sign in through 21st.dev (OAuth) or use an API key.
  - Old Magic API keys were reset. The old `/ui` command is described as a legacy convention, not part of the current tools.
- **Tools:**
  - `find`: search components, themes, templates, logos and inspiration.
  - `show`: pick from options.
  - `create`: 21st's AI generates a component (needs a paid AI plan).
  - `check`: reviews UI files against 21st's design rules, without changing them.
  - `more`: everything else.
- **Output:** React + Tailwind + **TypeScript**, compatible with shadcn/ui. Where files go, which npm dependencies get added, and Next.js specifics are **not documented**. Whether it follows *your* design tokens is **not documented**. It can apply community theme palettes in sketch mode.
- **Best at:** quickly getting a working, interactive component (a carousel, a fancy hero or a pricing table) from a large catalog.
- **Not good at, or watch out for:**
  - The output is TypeScript + Tailwind + shadcn. Your site is JavaScript + inline styles, so every component needs converting.
  - Community catalog components tend toward exactly the look Hallmark and unslop warn against.
  - Your prompts and code context go to 21st.dev's servers. Their data-handling terms are **not documented** on the pages read.
- **Maturity:** about 7.1k stars, ISC licence, last commit 7 Dec 2026, version 0.2.x. Early versions were tagged beta; no current beta label.
- **Cost:**
  - Free: **2 component retrievals per day**.
  - Builder: $6/mo yearly ($8 quarterly), unlimited retrieval, no AI.
  - Builder + AI: from $15/mo yearly for 500 credits.
  - Team plans also exist.
- **What it would add to your site:** occasional ready-made interactive pieces. With a site this small and a JS, inline-style codebase, the conversion work eats most of the time saved.

---

## 2. How they interact

### Interaction table

Read across a row. Each pair is described once; the mirror cell says "see opposite".

| | **Astryx** | **Hallmark** | **Hairline** | **unslop** | **21st.dev** |
|---|---|---|---|---|---|
| **Astryx** | — | **Conflicts**: both want to own themes and tokens (7 Astryx themes vs 50 Hallmark themes plus its `tokens.css`), and Hallmark outputs plain HTML/CSS, not Astryx components | **Complements**: Astryx has no illustrations; map Hairline's 6 colour variables to Astryx tokens by hand | **Overlaps**: the audit is fine, but unslop's presets and token export would compete with Astryx themes | **Conflicts**: two component sources (Astryx vs shadcn/Tailwind) mean two visual languages and two sets of building blocks |
| **Hallmark** | see opposite | — | **Complements**: Hallmark bans generic icons and hand-drawn windows; Hairline gives distinctive figures that can use Hallmark's tokens | **Overlaps**: both are anti-slop checkers (sloplint vs 72 rules), and both ship themes (50 themes vs 10 presets) | **Conflicts**: Hallmark's whole purpose is to avoid the generic catalog look that 21st's components tend to bring |
| **Hairline** | see opposite | see opposite | — | **Complements**: unslop checks the page around the figures; whether it checks Hairline's motion is not documented | **Complements**: illustrations vs components. Small overlap: 21st's `find` also searches SVG logos and inspiration |
| **unslop** | see opposite | see opposite | see opposite | — | **Overlaps**: 21st's `check` is also a design-rule review, and 21st themes vs unslop presets both apply palettes |
| **21st.dev** | see opposite | see opposite | see opposite | see opposite | — |

### Every overlap, spelled out

**Who sets themes and tokens.** Four tools can set colours, type and tokens. You want exactly one.

| Tool | How it sets tokens |
|---|---|
| Astryx | 7 themes plus `defineTheme`, using CSS custom properties and light/dark pairs |
| Hallmark | deals one of 50 themes, or custom mode, and writes `tokens.css` and `base.css` |
| unslop | 10 presets (`init --preset`, `unslop_apply_preset`) and `export-tokens` to a file you name |
| 21st.dev | can apply community theme palettes (sketch mode) |
| (yours today) | CSS variables in `globals.css` plus `data-theme` |

**Who adds components.**

| Tool | Components |
|---|---|
| Astryx | 150–200+ typed React components, styled with StyleX/CSS |
| 21st.dev | community shadcn/Tailwind/TypeScript components, copied in |
| Hallmark | not a component library; its themes include component *styles* in HTML/CSS |

**Who checks quality.**

| Tool | Checker |
|---|---|
| Hallmark | `sloplint`, plus browser checks with puppeteer and a reviewer pass |
| unslop | 72-rule `audit` and `refactor-plan` |
| 21st.dev | `check` (read-only) |

**Who writes agent instruction files.** This is easy to miss:
- Astryx's CLI writes an agent guide into `AGENTS.md`/`CLAUDE.md`.
- unslop's `init` edits `CLAUDE.md`, `.mcp.json` and rule files.
- Hallmark can install a Claude Code edit-time hook.

With several tools writing instructions, your agent gets competing directions ("use Astryx components" vs "apply preset X").

### Technical conflicts with your repo

1. **Styling system:**
   - Your site is inline styles plus CSS variables. Astryx needs StyleX installed; using its components alone doesn't need a build plugin.
   - Writing your own StyleX styles needs Babel and PostCSS plugins. A custom Babel config can change how Next.js compiles the site; how that interacts with Next 16's Turbopack is not documented by Astryx.
   - If you use Astryx's Tailwind bridge, it **changes Tailwind defaults** (`rounded-lg`, `shadow-md`) and needs a specific CSS layer order, or "theme overrides lose".
2. **Two dark-mode systems:** you switch themes with `data-theme` on `<html>`. Astryx uses its own `<Theme mode="system|light|dark">` and `light-dark()` pairs. Running both means syncing them by hand. Hairline is the exception: its `auto` mode already follows `data-theme="dark"`.
3. **Language:** 21st.dev outputs TypeScript; your project is JavaScript. Hallmark outputs HTML/CSS. Both need translating into your `.js` components.
4. **Token files:** Hallmark's `tokens.css` and unslop's `export-tokens` would create a token file next to your `globals.css` variables. Two sources of truth unless one replaces the other.
5. **Animation:** you have no animation library. Hairline adds its own animation loop next to your star canvas loop. Hallmark allows transform and opacity only, with a single reveal, which fits your `ScrollReveal` approach. unslop and Hallmark will both flag your 12 `transition: all` uses.
6. **Card surfaces:** Hairline's filled plates must match the background colour, which clashes with semi-transparent glass cards.
7. **Browser support:** Astryx's pop-up components need very recent browsers for full quality. That doesn't matter on your site today, which has no pop-ups.

---

## 3. Recommended roles and workflow

### One owner per job

| Job | Owner | Everyone else |
|---|---|---|
| **Direction and layout** | **Hallmark** | — |
| **Design tokens (colour, type, spacing, motion)** | **Hallmark**, written into your existing `globals.css` variables (replace, don't add a second file) | Astryx themes, unslop presets/export and 21st themes: **don't use** |
| **Components** | **Your own components**, restyled. Your site is small enough. | 21st.dev: inspiration only (`find`), never installed as-is. Astryx: only if you choose it *instead of* Hallmark tokens (see below). |
| **Illustrations** | **Hairline** (npm package figures, colours mapped to your tokens) | — |
| **Animation** | **Hallmark's motion rules**, applied to your own `ScrollReveal`/CSS; no new library | Hairline animates only its own figures |
| **Quality checks** | **unslop `audit`** as the independent check, plus Hallmark's sloplint while building, plus a manual check (keyboard, 375px, contrast) | 21st `check`: skip |

**If you really want Astryx,** it must own *both* tokens and components, and Hallmark drops to **custom mode for direction only**: its picks get translated into an Astryx `defineTheme`. Don't let both write tokens.

### Order to use them, and why
1. **Hallmark (direction first).** Decide what the site should feel like before choosing parts. Run it in redesign mode on the homepage, and keep its token decisions.
2. **Move tokens into `globals.css`.** Replace the current variable values instead of adding a parallel token file, so `ThemeProvider` and `data-theme` keep working.
3. **Restyle your components** to the new tokens. (Only here would 21st.dev come in, as a reference for one specific interactive piece.)
4. **Hairline** once the colours are settled, so figure colours map to final tokens. Give figures a solid surface.
5. **unslop audit last,** and after each later change. A checker is most useful as an outsider that didn't help make the design. Fix what it finds, then do a manual pass at 375px and 1280×800.

### Settings and features to avoid

| Tool | Avoid | Why |
|---|---|---|
| Astryx | Runtime themes on this SSR site; the Tailwind bridge unless needed; letting `cli init` write `CLAUDE.md` unreviewed | Hydration flash (their own warning); it changes Tailwind defaults; competing agent instructions |
| Hallmark | Theme "deal" *if* Astryx owns tokens (use custom mode); a separate `tokens.css` alongside `globals.css`; the comp step; global install (`-g`) and the edit-time hook until you've read them | Two token sources; costs money and needs a key; affects every project and runs code on every edit |
| Hairline | Default plate colours on translucent cards; the `look.mjs` preview unless you accept a Playwright install | Plates must match the background; it downloads a browser engine |
| unslop | `init --preset …`, `unslop_apply_preset`, `export-tokens`, and letting `init` edit `CLAUDE.md`/`.mcp.json` unreviewed | Each would override Hallmark's tokens or add competing agent instructions. Use `audit` and `refactor-plan` only. |
| 21st.dev | `create` (AI generation), sketch-mode community themes, installing catalog components as-is | Uses paid credits, imposes outside palettes, and brings in TypeScript/shadcn code that clashes with Hallmark's direction |

---

## 4. Do I need all five?

**No.** For a one-page portfolio with about 16 components and no app-style UI, five tools mostly means five sets of opinions fighting over the same few jobs.

| Tool | Verdict | Why |
|---|---|---|
| **Hallmark** | **Essential** | The only tool aimed at what you actually want: a distinct, non-generic direction. Its "no invented facts" rule matches yours. |
| **unslop** (audit only) | **Nice-to-have, cheap** | An independent rerunnable score. But it's young (about 90 stars) and overlaps Hallmark's sloplint. |
| **Hairline** | **Nice-to-have** | A real signature visual for Projects. Small size cost, easy to remove. |
| **21st.dev** | **Drop** | Converting from TypeScript/shadcn eats the time saved, the free tier is 2 per day, its look fights Hallmark, and your code leaves your machine. |
| **Astryx** | **Drop** | Beta, a big system built for app UIs, needs StyleX, and adds a second dark-mode system. You'd use a fraction of it. |

### Simpler setup: Hallmark + unslop (audit) + optional Hairline

| | **Simple setup (2–3 tools)** | **All five tools** |
|---|---|---|
| **Effort** | Low to medium: one direction, one token file, your existing components, plus a few figures | High: reconcile 4 token systems, 2 component sources, 3 checkers and several tools writing agent files; translate TS→JS and HTML→React |
| **Risk** | Low: two dev-time tools with no runtime footprint; one small runtime package | Higher: a beta framework (Astryx), StyleX/build changes, a hosted service seeing your code, more third-party scripts, more conflicting instructions |
| **Result** | A coherent, distinct site with one visual voice that still feels like *your* site | Likely *less* coherent. Mixed component styles and competing themes are exactly what makes sites look AI-assembled. |
| **Page speed** | Basically unchanged (Hairline has no dependencies) | Heavier: Astryx CSS/components plus whatever 21st components pull in (not documented) |
| **Undo cost** | Easy | Hard (Astryx touches every component) |

---

## 5. Risks

### Security: third-party skills and servers run code in your environment
- **Hallmark:**
  - It runs Node scripts (`theme.mjs`, `sloplint.mjs`, `capture.mjs`, `install-hook.mjs`).
  - The optional hook runs on every edit in Claude Code.
  - Browser checks need `puppeteer-core` and Chrome.
  - I did not read the scripts' source. Read them before installing, and prefer the per-project install over the global `-g`.
- **Hairline skills:** run `node build.mjs`, `validate.mjs` and `look.mjs`, and the last one installs `playwright-core`. The npm package itself has no dependencies.
- **unslop:**
  - It runs through `npx -y unslop-mcp`, which isn't pinned to a version, so you get whatever is newest each time.
  - It's a young project with about 90 stars and few reviewers.
  - `init` edits your agent instruction files.
  - Pin a version (`unslop-mcp@2.1.2`) if you use it.
- **21st.dev:** a **hosted** server. Your prompts and code context go to 21st.dev, and data handling is not documented on the pages read. Sign-in is OAuth or an API key.
- **Astryx:** the hosted MCP option sends queries to Meta's server; the local option runs a CLI. The CLI writes agent guide files.
- **General rule:** anything that edits `CLAUDE.md`, `.mcp.json` or hooks changes what your agent does in future sessions. Review those changes as carefully as code.

### Beta instability
- **Astryx** is explicitly beta (0.7.x, 350 open issues, 579 open PRs), and some packages are canary-only.
- **unslop** is at an early stage, and its npm version may lag behind its code.
- **21st.dev** renamed the product and reset old API keys this year, so expect more changes.
- **Hallmark** and **Hairline** are popular but have no tagged releases, so behaviour can change between installs.

### Bundle size and site speed
- **Hallmark and unslop:** **zero** runtime cost. They're dev-time only, but watch for extra fonts or photos Hallmark adds to the page.
- **Hairline:** small, with no dependencies, but it adds one animation loop per page next to your star canvas. Check it on a phone.
- **Astryx:** size numbers are **not documented**. It adds component code, CSS and StyleX. Importing each component from its own entry keeps this down.
- **21st.dev components:** whatever each one pulls in. The dependency list is **not documented**, but community components commonly bring animation and UI libraries.
- Your site currently has 4 runtime dependencies, which is a real speed advantage worth protecting.

### Lock-in: how hard each one is to remove later

| Tool | Removal difficulty | Why |
|---|---|---|
| Hallmark | **Very easy** | Leaves only CSS and tokens you own; uninstall the skill and hook |
| unslop | **Very easy** | Dev-time only; remove the MCP entry and the marked sections in `CLAUDE.md` and rule files |
| Hairline | **Easy** | Delete a few `<Figure>` uses and the package |
| 21st.dev | **Medium** | Copied code is yours, but any dependencies it added stay until you clean them up |
| Astryx | **Hard** | Its components, theme provider and StyleX would sit in every section; removing it means rebuilding the UI |

---

### Sources
- Astryx: astryx.atmeta.com (home, getting-started, theme, working-with-ai, styling-libraries, browser-support), github.com/meta/astryx (README, packages/core README)
- Hallmark: github.com/Nutlope/hallmark (repo page, README, skills/hallmark/SKILL.md)
- Hairline: github.com/lucasmarkes/hairline (repo page, README, skills/hairline-create and hairline-adopt SKILL.md)
- unslop: github.com/avivgerz-hue/unslop (repo page, README, package.json, SKILL.md)
- 21st.dev: 21st.dev/magic, 21st.dev/mcp.md, 21st.dev/pricing.md, 21st.dev/llms.txt, github.com/21st-dev/magic-mcp

**Not read** (so anything that depends on them is marked "not documented"):
- Hallmark's 50 theme files, `macrostructures.md` and script source
- Hairline's `rules.md` and CHANGELOG
- unslop's npm page and registry metadata
- Astryx's `/docs/tokens` and `/docs/motion`
- the last-commit dates for Astryx, Hallmark, Hairline and unslop
