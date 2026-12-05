# Roadmap

Passport designs papers for nations that don't exist: a passport cover and data page, a national identity card, and visa, entry and exit stamps, at passport.eurth.org. It is door 10 of Eurth's 2026 advent calendar and opens on 19 December 2026 at 00:00 Europe/Brussels.

Three parts: what comes next, what each release added (newest first), and what's not planned.

## Where to pick up

**28 November 2026.** The site is built and pushed, on top of @eurth/style 1.11.0 and @eurth/profile 1.0.1: four pages, the designer, the link, the profile file, downloads, sharing, the stamp's thump and two easter eggs. Stijn's fifteen points of 16 November are built, and on 28 November the tool was brought up to the handbook as it now stands (the release section below says what that took). `npm run check` (with svelte-check), `npm run build`, `npm test` (302 tests, the suite's own included), `npm run axe` and `npm run smoke` all pass. Nothing is deployed to passport.eurth.org, and nothing will be until the launch workflow opens the door on 19 December 2026 at 00:00 in Brussels.

What is left is under "Next", in order. Start with the first item.

To run it: Node 22.23 or newer (`node -v`; on Stijn's Mac, Homebrew's is first with `export PATH="/opt/homebrew/bin:$PATH"`), then `npm run dev`.

Decided on the way (say if you'd rather otherwise):

- **A real country's name is refused, not just noted,** as the issuing state, as a document's title, as the authority and on a stamp's own lines, with the note "That is a real country. Passport only makes papers for invented ones." Whole names only: a holder may be called Jordan and be born in a town called Georgia. Demonyms ("French") are not checked.
- **Dates are picked in the world's own calendar** (its months, month lengths and era) when the profile has one. Nothing is converted from ours.
- **A profile's arms are used only if they are pure vector drawing.** An SVG that wraps a photograph, a link or a script is turned away and one of our emblems stands in. Plain words in its title and description are let through, so the licence address in the credit line Arms writes for its lions no longer turns arms away (it did until 16 November). That credit line is shown under the papers and added to Copy description.
- **A visitor's own photograph and emblem are for the visit only** (Stijn, 16 November 2026, replacing "no photo uploads"). They are handed to the drawing beside the design, so the link, the profile and the saved cover never hold them; the profile's cover picture shows the design's own emblem or the nation's arms. An SVG that is pure drawing stays an SVG; anything else is drawn onto a canvas and kept as a PNG or JPEG, which also means nothing in an uploaded file can run.
- **A photograph has SPECIMEN across it, with a switch.** The mark was added unasked, because a real face is the one thing on these papers that isn't invented and the page's overprint passes below the portrait on the data page. Stijn first had it taken off, then asked to keep it or have a button (16 November 2026): so it is on by default, with a switch beside the photograph, for the visit only. The switch is for that one mark. The overprint on the page itself has none, as the brief says; a switch for that would be a change to the brief, and was not read into "a button to enable/disable specimen".
- **The cover's wear is not a setting.** Every cover has the same cloth grain, fold and creases. A choice between a new booklet and a worn one is under "After launch".
- **Random keeps a loaded nation.** With a profile loaded, Random changes the look, the holder and the stamps, and keeps the name, the people, the calendar and the arms.
- **The link is the suite's own form,** `?d=1.…`, so the shared helpers read and write it.
- **Documents are shown as pictures** (an `<img>` with the description as its alternative text), never as markup in the page. On the visa page each stamp is its own picture over a blank page, so it can be picked, dragged and thumped.
- **One typeface of its own, for one joke.** The handbook has the tools use the device's own fonts and no others. At Stijn's word (16 November 2026) the Arstotzka easter egg sets the interface in Departure Mono by Helena Zhang (SIL Open Font License 1.1), the pixel typeface status.eurth.org uses. The file and its licence are in `public/fonts/`, served by this site and fetched only when the joke is first triggered; the footer of the start page credits it. No document is drawn in it.
- **The header shows the yurt and the favicon is the yurt too;** Passport has no mark of its own yet.
- **The emblems and avatars stay as they are, drawn in code.** Stijn looked at all twenty-four on 15 November 2026 and kept them.

## Next

- **The launch holds its own door (5 December 2026).** GitHub starts scheduled runs hours late, so `launch.yml` is now scheduled every half hour from noon on 17 December to noon on 19 December, and the suite's doorkeeper (`@eurth/style` 1.16.0) lets the first run that arrives hold the door and open it at 00:00 on the minute. Nothing to do by hand on the night. Still to do once: a rehearsal, `gh workflow run launch.yml -f rehearsal=+4`, which walks the whole path with a pretend door and deploys nothing.
1. **Look at it again with your own eyes.** `npm run dev`, then: the cover (square spine, wrinkle, foil, chip mark), moving the pointer over the preview, Random, "Your own emblem" on the Cover tab with a picture and with arms downloaded from Arms, and "Your own photograph" on the Data page tab. Still not done by a person: loading `tests/fixtures/calderwyn.eurth.json` with Load profile and saving it again. The file pickers have only been driven by script.
2. **Browsers.** The 16 November changes were checked in Chrome and in Safari 27.2, by script: a visitor's own emblem (in its colours and stamped in foil) and photograph are drawn and are in the downloaded PNG, the link stays as it was, and the preview leans and lights up. Firefox has not been tried since those changes, and the cover's filters, the foil mask and the tilt are the parts to look at there. Before that, Safari and Firefox were checked on 15 November 2026 (Safari 27, Firefox 159): every document draws into a PNG with the profile's arms on it, long names squeeze sensibly, and in Safari the tabs, the thump and the link work. Safari can't make WebP and hands back a PNG without saying so; the file is now named `.png` and a note says why, through `pictureFilename()` in @eurth/style 1.3.0, which was added for this on 16 November 2026. Flagwright uses the helper too since 16 November, in its open pull request for the shared shell (0.2.0); its live site keeps the fault until that is merged.
3. **The profile's `passport` section:** `title` and `svg` (the cover) are proposed in [eurth-org/eurth-profile#2](https://github.com/eurth-org/eurth-profile/pull/2), which also asks what to do about designs too big for a 4,000-character link (today those travel under a key the schema doesn't name, `design`, and pass the profile's own check). Follow what is decided there.
4. **Lighthouse** must be read again after 28 November: the written pages now carry pictures in their HTML (glossary 313 kB, 85 kB sent; guide 234 kB, 65 kB sent). If performance drops under 95 on a page, the first thing to cut is the number of glossary pictures that show a whole document. Earlier: it ran in CI on 15 November and its assertions passed on all four pages (accessibility, best practices and SEO at 100, performance at 95 or better). The start page carries the whole designer, so watch its weight as it grows.
5. **CI is green** on GitHub (check, build, test, axe, Lighthouse), and its deploy step holds back until the door, as it should.
6. **Before the door:** on 18 December the launch workflow starts at 22:30 UTC. If it hasn't started by 22:45 UTC, start it by hand. After the launch, delete `launch.yml`.

7. **A fault to mend in @eurth/style, not here:** `calm()` and `soundOn()` answer from the script's own memory, so on a dev server (two copies of the script) a tool's island never hears the footer's Motion and Sound switches. Passport no longer depends on `calm()`; the stamp's thud still asks `playTones()`, so with `npm run dev` the Sound switch does nothing for it. Built sites are not affected. The mend belongs in the shell: answer from the page's own mark, or keep the suite out of the dev server's bundling.

8. **Icons for Load profile and Save profile:** those two buttons come from @eurth/profile (`ProfileButtons.svelte`) and have no icon, so they are the only buttons here with nothing to answer a click. Ask for icons there, for every tool at once.

9. **The eagle for the Arstotzka easter egg waits on its maker, and on Stijn's answer to him.** Stijn wrote to Lucas Pope (3909 LLC) on 16 November 2026, through the contact address on the game's press kit page, asking to show the Arstotzka emblem unaltered on the cover when the easter egg is triggered. He answered on 18 November: he thinks he is fine with it, but is slightly worried that stories or characters using such a passport would be taken as official, and asked whether a passport is tied to a country on eurth.org and whether Arstotzka could be made on the map. A reply is drafted in Stijn's Gmail (28 November), unsent. It answers both plainly (the tool stores nothing and is not connected to the map; a member did run a nation called Arstotzka on the map in 2017 and 2018), and offers three ways forward: a "fan tribute, not official" line in the easter egg and the footer; the eagle on screen only, with downloads keeping our star; or no eagle. None of those is built. If he says yes: add the emblem as a file of his, marked as his and kept outside this repository's Apache licence (a notice beside the file and a line in the README), have the easter egg use it in place of our star in whichever way he chose, and credit him and the game in the footer with the wording he prefers. If he says no, or doesn't answer, the star stays. What was promised in the first letter: only inside the easter egg, a credit in the footer, the file outside the open-source licence, and removal the same day if he asks.
10. **A preview is online, and has to come down.** On 28 November 2026, at Stijn's word, the built site was put on a Worker of its own, `eurth-passport-preview`, at https://eurth-passport-preview.stijn-vogels.workers.dev, so that Lucas Pope can see the easter egg. The handbook says a tool's site doesn't exist before its door, workers.dev included; this is an exception Stijn made for one reader. The preview sends `X-Robots-Tag: noindex, nofollow`, its `robots.txt` turns every crawler away, and nothing links to it. It is a copy made by hand (`wrangler deploy` with a config of its own, kept outside the repository), so it does not follow later pushes. The real Worker, `eurth-passport`, and passport.eurth.org are untouched and still not deployed. **Delete the preview once it has done its job, and before the door at the latest:** `npx wrangler delete --name eurth-passport-preview`.

### After launch

- More papers: a visa sticker, a driving licence, a seafarer's book, a laissez-passer.
- More avatars and emblems, and a mark of Passport's own for the favicon.
- Undo and redo.
- A choice of how worn the cover is: fresh from the office, or ten years in a pocket.
- The lean and the light on the templates page's covers too (today only the designer's preview has them).
- Opening an Arms link straight into the cover. Arms would have to offer its drawing code as a package first; today its arms come over as a downloaded SVG or in the profile file.
- Stamping the nation's arms in foil, as a visitor's own emblem can be.

## Releases

Nothing is live yet: the door opens on 19 December 2026. What is built so far, newest first.

### 2 December 2026: About, in Passport's own words (built, not yet live)

@eurth/style 1.15 gives every page an About window (the About pill in the blue bar, the "?" on the name's line and the ? key). Until now Passport's said what a search result says.

- **What Passport does, in two paragraphs of its own** (`about` in `eurth.config.mjs`): the papers it draws and what you choose, then where to start and that it is for fiction only.
- **No shortcuts to list.** Passport listens for no key of its own page-wide, so `keys` is left out and the window shows only the suite's two. The arrow keys move a stamp while that stamp has focus, which is the stamp's own keyboard operation; the help line under "Stamp it" still says so.
- **On @eurth/style 1.15.1 and @eurth/profile 1.1.1,** taken in with this change (from 1.13.0 and 1.0.1).

### 28 November 2026: caught up with the handbook (built, not yet live)

The handbook moved from @eurth/style 1.3 to 1.11 while Passport stood still, and four of its "Adopted" checks failed. All of this is so that the next push, and the door, are green.

- **A mark of Passport's own** (`src/assets/mark.svg`): a burgundy booklet with a square spine, the Eurth yurt in gold as its emblem, a title bar and a chip. It stands in front of the name on every page and is the favicon, the home-screen icon and the mark on the sharing image.
- **Settings in titled cards:** the state, the cover, the emblem, the words; the card, the holder, the portrait, the document, the paper; the stamps. Each under a heading with an icon.
- **The suite's Random** (`RandomButton`): it asks before it replaces work, once. Start again wears the suite's warning and says what it clears, when there is something to clear. Both sit beside the bar of documents, outside the part that scrolls.
- **"Download as", "Save & share" and "Export":** the picture's downloads beside the picture; the share row with Copy Markdown and the profile's Load and Save in one card; the papers as Markdown or plain text in another (`markdown.ts`).
- **Written pages on the shared parts, with pictures:** the guide opens with the data page, shows the four documents and has a table of contents; fifteen glossary terms have a picture drawn by the designer's own code (`content/pictures.ts`); the templates are tiles.
- **The footer's "With thanks"** carries Passport's two lines: what it takes after, and the credit for Departure Mono.
- **`npm run check` runs svelte-check too,** as the starter's does.
- **Checks:** 302 tests, 17 of them new: the Markdown (what it holds, and that typed text can't turn into markup), the page pictures, the toolbar.

Still to look at, noted under "Next": the pages are heavier than before (the glossary's HTML is 313 kB, 85 kB sent), so Lighthouse's performance number on `main` is the thing to watch.

### 16 November 2026: after Stijn's first look (built, not yet live)

Nine points from Stijn's first go through the designer, by his numbers.

- **1, 7, 8. A cover like a real booklet** (`render.ts`): square at the spine and round only where it opens (the pages inside keep four round corners); cloth grain, a slight roll in the board, a fold by the spine and two soft creases, all drawn by SVG filters from a few numbers; name, emblem, title and chip stamped in foil that catches the light, pressed into the board. Every band of the foil stays readable on its cover (3:1 or better).
- **4. The chip symbol** (`emblems.ts`) is drawn as on real passports: a bar above, a bar below, a line across and a circle in the middle.
- **2, 4.1. Your own emblem on the cover** (`CoverControls.svelte`, `pictures.ts`): an SVG, PNG, JPEG or WebP, in its own colours or stamped in foil by its outline. Arms made in Arms work as downloaded, and picking a nation's profile file there takes just its arms. The arms' credit line is shown under the papers.
- **3. Your own photograph on the data page and card** (`PhotoControls.svelte`): cropped to four by five, moved by dragging or with three sliders, with SPECIMEN across it unless the switch beside it is turned off.
- **Neither picture is stored:** not uploaded, not in the browser's storage, not in the link, not in the profile. The fiction rule on pictures was rewritten for this in `fiction.ts`, the guide, the start page, the glossary and the README, and `CLAUDE.md` records the change to the brief.
- **5. The preview leans and catches the light** as the pointer moves over it (`Designer.svelte`): a few degrees of tilt, and a pool of light that keeps the document's own outline. Not for touch, and not at all for visitors who asked for calm.
- **5.1. The lean, the light and the stamp's shake follow the footer's motion switch** (`motion.ts`), on the dev server as on the built site. The designer now asks the page itself (the shell marks `<html data-motion="still">`) instead of the suite's `calm()`, and the stylesheet lays the page flat by that same mark. `calm()` keeps the switch in the script's own memory, and `npm run dev` loads the suite's script twice (once for the shell, once bundled for the designer), so the designer's copy never heard the switch there. The built site loads one copy and always did follow it.
- **5.2. The light is half as bright** as it first was: at full strength it washed out the data page and the cards.
- **15. A second easter egg** (`fun.ts`): name the state Arstotzka, after the border post in the game Papers, Please, or any near spelling of it (Arstotzkan, Arstotska, Arstozka, the Cyrillic), and the designer answers "Glory to Arstotzka. Papers, please." While the name stands: the whole page goes to the suite's Night theme at once and its words are set in a pixel typeface, Departure Mono, the one status.eurth.org uses; the designer's controls lose their colour and their round corners; and a cover dark enough for it is stamped in red, name, emblem, title and chip alike, whatever lettering is chosen. Typed here, the name also turns the cover black with our own star on it; papers that arrive in a link keep the cover they came with. The documents themselves are untouched: they are pictures with their own lettering. All of it goes back when the name changes. The game's own eagle and its look are not drawn or copied: they are its maker's work (see "Not planned").
- **Two more switches for an emblem of your own** (`CoverControls.svelte`, `ground.ts`, `pictures.ts`): "Across the whole cover" lays it from edge to edge between the name and the title, keeping its shape; "Take out its background" clears the plain colour it came on, working inwards from the edges so that the same colour inside the emblem stays. Both are for the visit only, like the picture itself. An SVG whose size is given in per cent is now read by its own box.
- **6. Random** (`invent.ts`): one button for a whole invented state, with its name put together from syllables and checked against the real world, a holder, a card and three stamps.
- **9. The signature is written from the holder's name** (`signature.ts`): the given name's first letter, then the surname, in a joined-up hand. Each letter is a few points the pen passes through and one smooth line runs through them all; a capital is the letter written large; past nine letters the hand trails off into a line; a flourish runs back under. Names in other scripts sign as strokes. The same name always signs the same way.
- **10. Hair covers the head.** On five hairstyles the hair's top edge sat below the top of the skull, so a sliver of skin showed above it. The hairlines are redrawn, and a test holds the hair's outer edge outside the head.
- **11, 13. Buttons answer a click, as the handbook has it.** The suite animates a clicked button's icon and pops a tick into a chosen pill, so a control with neither had nothing to answer with. Every on/off pill (chip symbol, arms from the profile, stamped in foil, SPECIMEN across the photograph) now has the tick, and an icon of what it switches while it is off (`Toggle.svelte`); the document tabs have an icon each; the chosen cover colour has a tick; "Stamp it" bounces. Load profile and Save profile are @eurth/profile's own buttons and still have no icon: that is for that package (item 8 under "Next").
- **12. The download buttons line up** with the picture-size box beside them, not with its label.
- **14. The bar of documents stays at the top** of the window while the page scrolls, on one line that scrolls sideways when the screen is narrow. The preview sticks below it.
- **Checks:** 271 tests, 34 of them new: the signature, the hair, the pills and buttons, the bar, the motion switch, the own-picture rules (what counts as a picture, SPECIMEN across a photograph and its switch, nothing saved), arms with a credit line, the cover's outline, foil and wear, the chip mark, and 500 random states.

### 15 November 2026: the site (Phase 2; built, not yet live)

- **Started from the starter template** of @eurth/style 1.0.1: Astro, the shared shell, the three workflows as thin callers, `LAUNCH_AT` at 19 December 2026, 00:00 in Brussels, no workers.dev address and no deploy before the door.
- **Four pages:** the designer, twelve templates (each a link into the designer, with its cover and a stamp drawn at build time), the guide (from `src/content/guide.md`, with its sources and the day it was last updated) and the glossary of 42 terms. Titles, descriptions, canonical links and structured data on each (WebApplication, FAQPage, Article, DefinedTermSet, BreadcrumbList).
- **The designer** (`src/ui/`): tabs for the cover, the data page, both sides of the card and the stamps; controls for everything the model holds; "New holder" for an invented person; a note, in plain words, when a real country is typed.
- **The visa page:** every stamp is its own picture over a blank page, exactly where the download draws it. Pick one, drag it, or move it with the arrow keys; up to twelve to a page.
- **Saving:** the link (`?d=1.…`) follows the papers in the address bar; Load profile and Save profile from @eurth/profile, writing only the `passport` section. A loaded profile brings its name, arms, names and calendar.
- **Downloads:** SVG, PNG and WebP of each document, as it is or set on a ground in the suite's six sharing sizes; the chosen stamp on its own on a clear ground. Copy link, Copy picture, Copy description and the Share dialog.
- **Delight:** a stamp thumps onto the page and the page takes the knock (with a low thud when sound is on, and nothing at all for reduced motion); a visa for the Moon gets a second stamp and the toast "Bring a jacket."; "Nice." on the position sliders.
- **A picture is named for what it is:** Safari answers a request for WebP with a PNG, so the download is called `.png` and a note says so; if a browser can't draw the picture at all, a plain message points to the SVG.
- **Checks:** 237 tests. Besides Phase 1's: the suite's own (contrast, security headers, privacy, no spoilers, pages, launch date), links read by the shared helpers, what Passport writes checked by @eurth/profile's own validator, stamps on screen where the download draws them, and SPECIMEN kept in every sharing size. axe finds nothing on five pages in both themes.

### 15 November 2026: the engine and the words (Phase 1; built, not yet live)

- **The model** (`model.ts`, `clean.ts`): the issuing state, cover, holder, papers, card, up to twelve stamps and an optional calendar. Everything from a link or a file is checked and clamped.
- **Fiction only** (`fiction.ts`, `realworld.ts`, `tools/make-realworld.mjs`): SPECIMEN drawn last on every data page and card with no field to switch it off; portraits by id only and arms only if pure vector; a snapshot of 377 real country names and 526 codes that presets stay clear of and the tool declines to print; a decorative strip in place of a machine-readable zone, and no text field able to hold a line that looks like one. 32 tests, over 300 seeded designs, every template and hostile input, with a checker for real zones kept in the tests only.
- **Drawing** (`emblems.ts`, `portraits.ts`, `patterns.ts`, `stamps.ts`, `render.ts`, `svg.ts`): twelve emblems, twelve avatars in six skin tones, five security patterns, stamps in six shapes with five borders and seeded wear, and the cover, data page, both sides of the card, each stamp and the visa page as SVG with a title and description inside.
- **Words** (`describe.ts`): every document in plain sentences, and a summary for the profile.
- **Saving** (`link.ts`, `profile.ts`): the design as `?d=1.…` holding only what differs from the opening design; the profile's `passport` section, read and written without touching anything else.
- **Holders and dates** (`names.ts`, `dates.ts`, `random.ts`): seeded invented holders, from the profile's names when it has them; dates in the profile's calendar.
- **Twelve templates** (`templates.ts`) and **the Moon** (`fun.ts`): a visa that names the Moon gets "Bring a jacket."
- **The guide, glossary and sources** (`src/content/`): about 2,600 words in seven sections, 42 terms, 12 sources checked on 14 November 2026.
- **Kit:** TypeScript, Vitest, a CI workflow that checks and tests, and a contact sheet of every drawing (`npm run sheet`).

Known limits, for Phase 2 or after:

- The guide's sources for a few claims are secondary (the railways and the nineteenth-century lull; the Safe Conducts Act 1414 rests on HM Passport Office's history page). Details that couldn't be checked were left out.
- Text can't be measured without a browser, so long lines are shrunk by estimate and then squeezed with `textLength`. The longest cases looked right in Chrome, Safari and Firefox on 15 November 2026.

## Not planned

- **Keeping a visitor's photograph or emblem** anywhere: on a server, in the browser, in the link or in the profile. (Until 16 November 2026 photographs were ruled out altogether; Stijn changed that.)
- **The Papers, Please eagle built into the tool,** for the Arstotzka easter egg. Stijn asked for it several times on 16 November 2026, with the game's logo attached as a picture and as an SVG. It is the game's own artwork and trade mark (Lucas Pope, 3909 LLC), and this repository is public and Apache-licensed, so it isn't drawn, traced or shipped here unless its maker says it may be. The joke stamps the cover in red with one of our own emblems instead. Two ways to an eagle remain: a visitor can put any picture they have the right to use on their own cover with "Your own emblem", for their visit; and a heraldic eagle from Wikimedia Commons, free to use, could become a thirteenth emblem if Stijn picks one.
- **Switching off SPECIMEN.** It is part of the drawing, not a setting.
- **A real machine-readable zone,** or anything a document reader would accept.
- **Real countries,** as templates, as issuing states, or on titles and stamps. Plenty of the world's passports are pictured elsewhere; this tool is for new ones.
- **Print-ready, actual-size output** (millimetre sizes, bleed, booklet imposition). Passport makes pictures for wikis, forums and stories.
- **Accounts, or designs kept on a server.** A design lives in its link or its file; nothing is stored.
- **AI-generated portraits or emblems.** Every shape is drawn by code or by a person.
