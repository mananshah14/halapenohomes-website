# Halapeno Homes — full project context (for Claude Code memory)

Last updated: 28 Sep 2026. Owner: Manan Shah (manan.s@plumhq.com). Working from a Mac ("abcs-macbook-pro-local"), timezone Asia/Kolkata.
Drop this file in as `CLAUDE.md` at the repo root (or `~/.claude/CLAUDE.md`). Everything below was established in one Cowork session that produced three site versions; v3 is current.

---

## 1. The business (facts, not assumptions)

- **Name:** Halapeno Homes (spelled *Halapeno*, not Jalapeno — confirmed by the brand deck).
- **What it is:** curated, premium coliving. Small handpicked homes (a full flat, four residents) for people building a life in a new city.
- **City:** **Ahmedabad only.** The plan is to scale *within* Ahmedabad for now. Never list or hint at other cities on the site.
- **Homes today:** exactly one operating home, but **the website must never say or imply there is only one house.** Copy uses "every Halapeno home", "our homes · Ahmedabad", "same rules, every house", and a "Next home · Ahmedabad · waitlist" entry so it reads as a growing operation without inventing a property.
- **Occupancy model:** co-ed (mixed) homes, 4 residents, twin-sharing (two single beds per bedroom). Each bedroom has its own bathroom. **Do not write "twin-sharing" on the website** (owner, 25 Nov 2026) — say "two bedrooms, bath attached"; the availability table may still list Bed 1–4.
- **Pricing:** **never shown on the site.** Enquire on WhatsApp. Copy says pricing is shared once move-in date is known; "no hidden charges".
- **Enquiry channel:** **WhatsApp only** (pre-filled `wa.me` links). No form backend, no email capture forms.
- **Society disclosure:** **do NOT name the society or flat on the website** (owner reversed this on 25 Nov 2026 — "remove the flat name"). Then "not TMI on the flat name and all" (same day): no room dimensions, no map link. FINAL rule (25 Nov 2026, last word): **"Do not put any name of the society"** — no Godrej, no Green Glades, no Garden City anywhere on the site. The location may be given as "S.G. Highway, Ahmedabad" only. Home name in CONFIG is "S.G. Highway". The Godrej disclaimer was removed with the name. Amenities may still be listed generically. Keep the line that Halapeno is an independent operator and amenities are subject to the society's rules. The society name (Godrej Green Glades, Godrej Garden City) stays in this file for internal reference and in the Customer Service Agreement, not on the site.
- **Logo:** not yet supplied ("will add soon"). Site currently uses a text wordmark. **Tagline:** the deck's tagline slide was image-only and could not be extracted — still unknown.
- **Contact details:** not yet supplied. Placeholders in code: WhatsApp `919825518567` (set 30 Nov 2026 from the owner), Instagram `halapenohomes`, email `hello@halapenohomes.com`.

## 2. Brand deck (source of truth — "Green Modern Brand Strategy Presentation", 12 slides)

- **Meaning:** "Halapeno Homes is a curated living space where strangers become friends and a house becomes home, a space that finally feels like ghar."
- **Vision:** "Home isn't a place. It's a feeling and we build it, city after city." (Keep the sentence; do not extrapolate it into listing cities.)
- **Mission:** "To make every person building a life away from home feel like they never left it, no matter which city they move to."
- **Core values (exact wording):** Community First · Curated, Not Crowded · Safety, Non-Negotiable · Premium living.
- **Positioning:** "the antidote to scaled, impersonal coliving: a small, handpicked home for people building a life in a new city, where safety doesn't come with a curfew, and premiumness doesn't come with compromise."
- **Differentiation:** "Halapeno Homes isn't your average coliving setup. It's small, handpicked, and full of character, where strangers turn into your people, not just faceless flatmates. Safety here comes with real freedom, not curfews, and premium living that doesn't ask you to compromise on who you are. Because we're not just renting rooms, we're building a home with a little personality, one that finally feels like ghar."
- **Target audience:** 20–30 years old; working professionals; students of reputed colleges (Nirma University is next door to the home).
- **Colours (the ONLY four allowed):** `#eadccc` cream · `#7c714e` olive · `#543e2c` brown · `#9d8164` tan.
- **Fonts (updated 26 Oct 2026):** the brand typeface is **Chillax** (Manushi Parikh / Indian Type Foundry, free via Fontshare) — owner supplied the six static weights (200–700). Feedback on 25 Nov 2026: "too many fonts" → the site now uses exactly two faces and two weights: Chillax 600 (headings, wordmark, buttons) and Chillax 400 (body, labels), plus Pinyon Script only for "ghar."-style accents. Only `chillax-regular.woff2` and `chillax-semibold.woff2` ship; the other four weights were removed from `assets/fonts/`, one `@font-face` family "Chillax" declared at the top of `src/template.html`. The deck's Helvetica/Arial are now fallbacks only. The cursive accent ("ghar.") still uses **Pinyon Script** (Google Fonts) as a stand-in for the deck's Magnolia Script until that file is supplied.
- **Voice:** warm, confident, slightly playful, personal; never corporate, never "hostel"/"PG" as a self-description; light Hinglish — "ghar" (home) is the signature word, always set in the script face.

## 3. Owner's standing instructions (in the order they were given)

1. Ask questions before assuming. (He explicitly said "Ask me more questions before assuming.")
2. Olive green is the major colour — the deck's `#7c714e`.
3. Then, stricter: **"keep the colours as per brand deck only"** — no tints/shades invented outside the four (cream at reduced opacity is used for hairlines and secondary text; that was accepted).
4. "Make an out of the box website… take the best plugins… it has to be the best website in the world." He wants craft and motion, not a template.
5. Website cannot say there's only one house.
6. He tried to bring in Superdesign (`@superdesign/cli`) — see §8.
7. Latest brief: a **portal-hero, record-label-style spec** (see §6) — translated into the brand's colours and fonts.

## 4. The property (from the architect's layout PDF + Godrej brochure + photos)

**Address:** Godrej Green Glades, Godrej Garden City, Jagatpur, behind Nirma University, off Sarkhej–Gandhinagar (S.G.) Highway, Ahmedabad 382470. RERA: PR/GJ/AHMEDABAD/AHMEDABAD CITY/AUDA/RAA04138/271118. Tower and floor **unknown** (copy says "a high floor" — that is an assumption; verify or remove).

**Unit (layout by Workshop Inc., "Godrej Garden City – Residence", furniture layout dated 22.08.2026, two options):**
- Bedroom 1: 9'10" × 10'6" — two single beds, wardrobe.
- Toilet 1: 4'2" × 6'10" (attached to Bedroom 1).
- Living & dining: 9'10" × 16'3" — L-shaped sofa, dining table for four; the long wall is the **projector wall**.
- Kitchen: 6'9" × 14' — with fridge.
- Bedroom 2: 9'10" × 13'11" — two single beds, wardrobe.
- Toilet 2: 4'8" × 6'11".
- Washing machine (W.M.) in the wash/utility area.
- Brochure 2BHK "Super Max" carpet area ≈ 615–624 sq ft; site says "~620 sq ft" (reasonable, not confirmed for this unit).

**Society amenities (Godrej Green Glades brochure):** swimming pool, gymnasium, badminton court, basketball court & skating area, box cricket, movie hall, lounge cum library, pool & billiards zone, TT cum board games room, multipurpose hall/room, walking track within the cluster, outdoor fitness, meditation + martial arts court, laughter zone + yoga zone, hammock corner, outdoor reading areas, central greens, fruit orchard, swing grove, pet corner, children's/toddler play areas, community interaction zones, stepped plaza. Specs: vitrified tiles, granite kitchen counter, SS sink, aluminium sliding windows, wall-mounted WC, shower mixer, geyser provision, AC points in all bedrooms and living, DG backup for lifts/common areas, 3 lifts per tower (2 in tower D), gated with security.

**Photos on hand (real, from the owner):**
- `living-before` — the bare flat: white walls, vitrified floor, ceiling fan, black-grill window.
- `living-after` — the finished living room at night: ceiling-mounted projector showing football on the wall, built-in wooden shelving with books and plants, floor lamp, grey sofa with blue cushions, round wooden coffee table, navy bean bag. **Hero image.**
- A third image (minimalist projector on a floating oak shelf, beige room) is a **design mood reference, not the property** — do not present it as a Halapeno home.
- Derived crops in `assets/`: `living-after-hero.jpg`, `living-after.jpg`, `living-before.jpg` (bottom watermark strip cropped off), `detail-shelf.jpg`, `detail-lamp.jpg`, `detail-table.jpg`, and square deck crops `sq-living.jpg`, `sq-before.jpg`, `sq-shelf.jpg`, `sq-lamp.jpg`, `sq-table.jpg`.
- **Missing:** bedroom, kitchen, bathroom and society (pool/gym) photos. Deck/plan slots show honest "photo coming soon" states rather than stock imagery.

## 4b. Meeting feedback applied 26 Nov 2026 (14 points)
Hero: only "Ahmedabad" top-left and "Scroll to open" bottom-right; no availability pill, no "curated coliving", no "handpicked housemates · no curfew", no bottom-left location/beds line. Fold: dashes replaced by commas; "small" removed; wording "handpicked homes inside gated societies, where safety has no curfew and premium has no compromise". Our homes: no "wall of books", no projector wall in copy; use "ambient lighting, curated furniture", socialising/networking, personality; only two facts (4 housemates per flat · 2+2); second button is "What's included" → #roster. "The Halapeno way": "per flat" not "per home"; Living = "A projector wall" (the flat does have one); Society row (gated, pool & gym · clubhouse access) separate from a new Security row (Biometric lock & CCTV · 24×7); Included = "Housekeeping & Wi-Fi" (NO utilities — not provided); Pricing = "A predefined contract, no surprises · 0 surprise increments". **Availability section removed entirely** (and the beds data with it; CONFIG.homes is now just code/name/area). Unchanged on purpose: "Book a visit" and the independent-operator disclaimer. Open: the Curfew row's right-hand label — "come & go freely" is a placeholder the meeting did not settle; "List your flat" footer link (a WhatsApp prompt for flat owners who want Halapeno to run their flat) — purpose unconfirmed.

## 4c. Photos of the real flat + "Step inside" hero (27 Nov 2026)
Owner sent 18 photos and two 6-second clips of the actual flat (tower/flat number visible on the door sign in two shots — cropped out; never show it). It is the ONLY home (POC); the projector living room on the site is the design that this flat's living room is being finished to. Usable: bedroom symmetrical day (curtains open), day (curtains closed), night with cove lighting (hero), entrance with backlit round mirror (lit and dark versions), door open, wardrobe + floating shelves, dining with green cane chairs. Not usable yet: kitchen (mop/towels), bathroom (broom), living room (boxes). Pillows still in plastic and labels visible in bedroom shots — a reshoot checklist was given (tripod spots, plastic off, labels off, living room from the boxes-photo position, lights-on evening shots, corridor and door-opening frames).
**REVERTED the same day** — owner: "looks shit and pictures are cropped" (portrait phone photos crop badly as full-bleed desktop frames). The portal hero with the projector living room is back and must stay until there are landscape, tripod-shot photos. The step-inside idea is parked; notes kept for reference: it was a 400vh (300svh mobile) sticky stage with four full-bleed frames bound to scroll — door (wordmark grows/tightens/splits over it, caption "Lock clicks.") → entrance mirror ("The mirror lights up.") → bedroom by day ("Your room, by day.") → evening falls (dusk veil to ~0.96) → **Lights on** (night frame revealed under the dark, warm glow bloom, caption "Lights on. You're home."). Day and night frames are not pixel-aligned (different distance), which is why the swap happens under full dusk. Reversible; reduced-motion shows the night frame static. Frames: `assets/hero-door.jpg` (cropped to remove the sign), `hero-mirror.jpg`, `hero-day.jpg`, `hero-night.jpg`.
Also added: **Before/after** section (`#ba`, drag wipe, settles to 46% on first view) using the bare-flat photo vs the projector living-room design, captioned "Living room · finishing now"; a **phone-framed 12-second loop** (`assets/walk.mp4`, both clips stitched, muted/autoplay/loop/playsinline, poster `walk-poster.jpg`) under the facts in Homes; deck re-cut to 9 cards (bed night, entrance, bed day, floor-plan card, dining, wardrobe, living room design, gated society, next-home waitlist). The fold's floating orb now uses the entrance crop. `build.py` handles `{{VID:name}}` (relative path for deploy, base64 data URI for the artifact).

## 4d. v5 — research-led upgrade (27 Nov 2026)
Owner asked to "go to the internet and figure out the best ways to make this the world's best website in this space" and to edit the photos. Research (Cohabs, Outsite, Stanza Living, Zolo; Common and Settl unreachable) → recurring patterns: a feeling-led hero promise; a numbered enquiry→move-in path; "what's included" in plain words (Cohabs "All included", Zolo's four-row "Your Stay. Your Way." panel); named-member proof (NOT usable — no invented quotes); scale numbers and press rows (NOT usable — none real); one verb-led CTA repeated; location as search key (NOT usable — no location detail); the operator's own tools as trust (lock, support). Anti-patterns avoided: scale counts, city grids, discount banners, persona testimonials, link directories.
Applied, all from the owner's own Customer Service Agreement draft (so FLAG to the owner if the terms change): **"Your stay, your way"** panel (`#way`): share a room or take one; 11-month term, 3-month minimum, 30 days' notice, rent fixed for the term; biometric lock with a personal access code, deactivated on move-out; support 10–7 on working days, emergencies any hour. **Included / paid at actuals** two-column list under the roster (Wi-Fi, housekeeping of common areas, maintenance coordination, lock access, society amenities vs electricity share, LPG, cook/house-help if wanted, society move-in charges, refundable deposit). **Four steps** (`#steps`, "No brokers in between" — says no brokers, does not promise a timeline). **FAQ** (`#faq`, six answers drawn only from the agreement and owner statements; guest hours deliberately unspecified; pets not permitted per Schedule 1). **WhatsApp composer** in the Close (who · when · visit / video walk-through / terms first → pre-filled message). **Mobile sticky CTA bar** (≤640px: Book a visit + The terms; body gets bottom padding). **OG share image** `assets/og-image.jpg` (1200×630, wordmark set in Chillax from the WOFF2 + the night bedroom) + canonical + twitter card — matters for WhatsApp link previews. Nav now: Homes · Terms · Included · FAQ · Contact. Deck images lazy-load.
Photo edits made in code (OpenCV): AC brand/energy stickers inpainted out of both bedroom shots; gentle warm LAB grade (+4–6 b, 1.04 contrast) on all five deck squares; squares re-cut. Pillow plastic and the mattress label are NOT removable by inpainting — reshoot needed.

## 4e. v6 — Niraj Mehta review applied (27 Nov 2026)
Owner relayed a review meeting (Niraj Mehta); every point below was approved by the owner and is now live. Do not undo any of it without asking.
- **Headers brighter, bigger, catchier.** All h2 now set in full cream `#eadccc` (no tan/muted phrases inside headings) and ~20% larger: fold clamp(30px,4.6vw,68px); gallery/FAQ clamp(34px,4.6vw,64px); "Tell us what we missed." and the close clamp(38px,5.4vw,80px).
- **Fold:** the opening line stays word for word ("A curated living space where strangers become friends and a house becomes home, a space that *finally feels like ghar.*"); the paragraph under it was removed.
- **Homes:** "Homes with a little personality." replaced by **"After a long day, sometimes all you want is a little privacy, a moment of quiet, and a space that feels like *yours.*"** followed by the bold underlined link **"Come experience it yourself."** → `#book`. The facts strip and the small phone-loop video were dropped from this section; the throwable card deck stays.
- **Gallery** (`#gallery`, new nav tab): the full-house walk-through video goes here, never as a small screen on the home page. Until the owner's friend delivers the film, `walk.mp4` (the two WhatsApp clips) plays there with controls, labelled "Full house walk-through · coming soon". Layout: portrait video sticky on the left, nine full-frame photos (`assets/g-*.jpg`, AC labels inpainted, warm grade, door-sign cropped, **no square crops**) in a 2-col grid on the right, closing with a "See it for yourself → Book a viewing" tile. JS reads the video's real aspect on `loadedmetadata`; a landscape film automatically switches `.gbody.wide` (video full-width above a 3-col grid). To swap in the final film: replace `assets/walk.mp4` + `walk-poster.jpg`, rebuild.
- **Removed:** the before/after "shell to home" slider (`#ba`), the "Your stay, your way" terms panel (`#way`), the four-step "from hello to move-in" (`#steps`), and the three-tap WhatsApp composer in the close.
- **Amenities → "Tell us what we missed."** (`#missed`): h2, then "What's the one thing you wish your last place had?", then "We've thought about what makes everyday life easier in a shared home. Take a look at what's included, then come see it for yourself." Two boxes: **What's included** (`<details id="included">`, click to expand: the eight roster rows + In the rent / Paid at actuals + nothing else) and **Book a viewing** (`#book`, form: name · phone/WhatsApp number · how (In person / On a live video call / Send me the walk-through video) → opens WhatsApp with a pre-filled message; no backend, nothing stored).
- Nav: Gallery · What's included · Contact (FAQ tab removed with the section); nav button and mobile sticky bar: "Book a viewing" (→ `#book`) + "Gallery". The close (heading, disclaimer, WhatsApp/Email, footer, bigmark) is unchanged; the FAQ was removed afterwards ("for now").
- Direction from the meeting to keep applying: the site should feel **personal and lavish**; "the first page carries the whole brand".

## 4f. Review round applied 2 Dec 2026
Owner relayed a second review (six bullet points). Applied:
- **Homes headline** is now exactly "After a long day, all you want is a moment of quiet and a space that feels like *yours.*" Deck captions shortened to a phrase each; details live in the What's-included box.
- **Hero** = the illustration `assets/cover.jpg`, **exactly as supplied**: whole (`object-fit:contain`), no zoom, no duotone wash, no vignette (`.duo`/`.veil` are `display:none`), over a soft blurred copy of itself that fills the rest of the frame; the open-state wordmark is brown with a faint cream glow. Owner's words (2 Dec 2026): "use this only as the cover image for the 1st page … do not zoom in … use it as it is" — so the illustration appears nowhere else (not in the gallery, not as a deck card; card 07 is a text card "The living room."). An entrance-photo hero was tried for a few hours after the review meeting and rejected. The gallery is one even 3-column grid (phones: 2 columns): video tile (3:4, olive bars; a landscape film gets `.vid.wide` full-width) · 8 photos. The orange night entrance (`g-entrance-night`) was dropped; `g-entrance`, `g-door`, `sq-entrance` had their yellow cast reduced (LAB b-channel, never past neutral — a first attempt overshot to blue). Deck card 07 is now the illustration square `sq-cover.jpg` ("Sofa, centre table and a TV unit — the design"); `sq-living`/`living-after*.jpg` are unused (projector wall is no longer the plan).
- **Copy rules from this round:** never state how many people live in a flat (no "4 per flat", no "Four people"); rooms = "two rooms with attached bathrooms, a full kitchen and a utility room"; each room = "a wardrobe each, open shelves, a vanity and drawers"; dining = "Dining · house dinners and long conversations"; living = "sofa, centre table & TV unit" (projector wall gone); society = gated, off S.G. Highway, 24×7 security, pool, gym, multipurpose court (no movie hall, no library lounge, no badminton/basketball); housemates = "handpicked & verified" with no number; in the rent = housekeeping, Wi-Fi and gas; paid at actuals = electricity share, cook and groceries, deposit (LPG and society move-in charges removed).
- **CTA:** "Book a visit" everywhere (was "viewing"); GA event renamed `visit_request`. The booking CTA appears only in the nav, the homes link, the form and the phone bar. A "Join our WhatsApp community" CTA was added from the meeting notes and **removed the same day — the owner: "There is no WhatsApp community as such."** Do not add one unless the owner creates a group and supplies the invite link.
- **Tracking:** `section_view` / `section_time` / `page_exit` events (IntersectionObserver, threshold .35, flushed on pagehide/visibilitychange) so GA4 can show time per section and where visitors leave; only `*_click` and `video_play` events are mirrored to the Leads sheet's Clicks tab. GA4 only has data from the day it was connected; **there is no older traffic data anywhere** — Cloudflare Web Analytics was never switched on (no token yet) and the DNS was DNS-only, so Cloudflare recorded nothing.
- Hosting note: the site now also deploys on **Vercel** (project `halapenohomes-website`, git-integrated: every push to `main` builds production; `vercel.json` holds the /ig /story /wa /qr /google UTM redirects). The apex redirects to www; canonical is https://www.halapenohomes.com/. A second Claude session on the owner's Mac also pushes to this repo — always `git pull --ff-only` before editing and rebase on conflict.

## 4g. Finished-flat photos and the full walk-through (13 Dec 2026)
Owner pointed at two WhatsApp exports in `~/Downloads` ("WhatsApp Unknown 2026-12-13 at 2.50.31 PM" = 21 photos + 4 videos shot 8 Dec; "…2.50.33 PM" = 14 kitchen/bathroom photos shot 7 Dec) and asked for the best content to be published. The flat is now finished and furnished (beige sofa, round wooden coffee table, two ottomans, brown curtains, yellow/cream bedding with reading lights, grey-blue kitchen cabinets on black granite, cane dining chairs, open wardrobe with drawers). Selected and shipped:
- **Gallery** (`assets/n-*.jpg`, 961×1280 WhatsApp-size, AC stickers inpainted on both bedroom shots, light warm grade): living · bedroom · kitchen · dining · the other bedroom · wardrobe · living in the evening · attached bathroom, plus the **full walk-through video** `assets/walk.mp4` — the 68-second clip "WhatsApp Video 2026-12-08 at 4.52.29 PM.mp4" (front door and fingerprint lock → entrance → living → dining → kitchen → bedroom → bathroom → wardrobe → living), re-encoded 480×854 h264 crf 25, muted, 7.4 MB; poster at 13 s. The artifact build inlines `src/walk-preview.mp4` (360×640, 1.4 MB) instead so it stays under the artifact size cap. The other three clips (42 s, 51 s, 61 s) cover the same route; the 42 s one is the runner-up if a shorter film is ever wanted.
- **Deck** now all real photos: living · bedroom · kitchen · type card (rooms) · dining · wardrobe · the other bedroom · society · waitlist (`assets/sq-n-*.jpg`, 900² centre crops). The fold orb uses `sq-n-living.jpg`.
- **OG share image** regenerated with the living room.
- Removed from the repo: every pre-furnishing photo (`g-*`, `sq-bed-*`, `sq-dining`, `sq-entrance`, `sq-living`, `sq-wardrobe`, `living-after*`, `living-before`). Not used (available in the export if wanted): bathroom wide shots, utility room (mop bucket in frame), water purifier, dish racks, the kitchen-counter set-up shots, and the front-door shot (shows the "C2 1703" flat number — never publish without cropping it out).
- (superseded by §4h on the same day: the illustration was replaced by the real living room; the film is 66 s after trimming.)

## 4h. "All real pictures" + research-led polish (13 Dec 2026)
Owner: "we have the Sofa as well and all are real pictures please use them and make a little enhancements if needed and make the best website in the world. Before that please take inspiration from all required websites." Research (Cohabs homepage; DesignRush best real-estate sites 2026; Everything Coliving brand guide; Coliving Insights on the Cohabs design approach) → patterns applied: one headline + one sentence + one button in the hero; the walk-through reachable from the hero; room tiles that open a lightbox; a factual trust row instead of testimonials; "all included" stated concretely (already the What's-included box); primary CTA repeated in header, hero, form and phone bar. Not applied: scale stats, press logos, member stories, city grids, pricing, "sign within 48 h"-style promises (nothing true to promise yet).
- **Hero = the real living room** (`n-living.jpg`), whole, no zoom, no wash, blurred fill at the sides — the illustration `cover.jpg` is gone from the repo ("all are real pictures"). When the panels are fully open (e > .85) two actions fade in at the bottom: **Book a visit** and **Watch the walk-through ▶** (opens the lightbox on the film).
- **Trust strip** under the opening line (`.facts`): Off S.G. Highway · Handpicked, verified housemates · Biometric lock & CCTV · Housekeeping, Wi-Fi & gas in the rent · No curfew. All owner-confirmed facts; add nothing here that is not.
- **Lightbox** (`#lb`): every gallery tile and the film open full-screen with caption, counter, ← → keys, swipe, Esc, click-outside, focus return; the film plays with sound in the lightbox (muted autoplay fallback). Events: `lightbox_open{item}`, `video_play{where:"lightbox"}`.
- **Photo enhancement** (all `n-*.jpg`, in place; the originals are in the owner's Downloads export): grey-world white balance on mid-tones (removes the phone's green-yellow cast), shadows lifted (gamma .92), +6% contrast and saturation, light non-local-means denoise, unsharp mask — "a little enhancement", nothing that changes what the rooms look like. Squares, poster and OG regenerated from the enhanced files.
- **Film trimmed by 1.6 s**: the original opens on the front door with the "C2 1703" number plate on the wall; the cut starts at the hand reaching for the fingerprint lock. Now 66 s. Never publish the untrimmed clip.
- The leads `fetch` now swallows network errors (`.catch`) so an offline visitor never sees a console error.

## 5. Evidence rules (things that must NOT be invented)

- No fabricated testimonials, reviews, press, ratings, resident counts or "X happy residents". A brand-voice card ("What we're building") replaced an earlier invented quote. Add real quotes only with the resident's permission.
- No prices, no "starting from".
- No other cities, no "coming soon: Mumbai/Pune".
- Availability was removed from the site (26 Nov 2026). Never show bed status again without the owner supplying real data.
- Assumptions currently in copy that the owner has not confirmed: "a high floor"; housekeeping, Wi-Fi and utilities included; "first house dinner is on us" (v2 only); deposit = one month, one-month notice (v2 FAQ only); meals add-on (v2 FAQ only). v3 avoids most of these; keep it that way until confirmed.

## 6. Current design spec — v3 "portal hero" (what is live)

The owner supplied a detailed record-label landing-page spec; it was applied with the brand's palette and fonts substituted for the spec's (spec asked for near-black/amber/teal and Syne/Sora — **rejected**, deck colours/fonts only).

**Palette mapping:** ground = olive `#7c714e`; secondary ground = brown `#543e2c`; ink = cream `#eadccc`; accent = tan `#9d8164` **only on type, dots and rules, never a filled area**; hairlines = `rgba(234,220,204,.16)`; secondary ink = cream at .74 opacity; muted = cream at .5. WhatsApp green is *not* used in v3 (buttons are cream/olive). No gradients as banners, no glows, no drop shadows except on deck cards.

**Type:** Chillax throughout — display 600 at tracking −.02 to −.03em; small type 400 at 10.5–16px; uppercase labels 500 at .14em; outlined index 700 (Chillax has no 800). Script accent = Pinyon Script for "ghar." and single-phrase accents.

**Sections, in order (v6, live):** hero → fold → homes+deck → gallery → tell-us-what-we-missed (included box + viewing form) → close. (FAQ removed 27 Nov 2026 at the owner's request — "remove questions section for now"; the six answers are in git history at commit 811cb1c if wanted back.)
1. **Portal hero** (reinstated 27 Nov 2026 after a one-day step-inside experiment, see §4c) (`.portal` 250vh on desktop, **150svh under 960px**, sticky `.stage` 100svh, `isolation:isolate`). Layers back→front: full-bleed **cover illustration** `assets/cover.jpg` (owner-supplied 1 Dec 2026: the living room photo with sketched-in housemates, sofa, rug and handwritten labels "Ready to move in soon", "living with a view", "curated living"; it replaced the night projector-room photo `living-after-hero.jpg`, still in assets). **Shown whole, uncropped (`object-fit:contain`), with no zoom** — the owner rejected the first cropped/zoomed version ("has to be original image") — over a blurred, scaled copy of itself (`.stage .bg`, blur 34px) that fills the rest of the frame; the "Ready to move in soon" lettering at the top was removed from the file at the owner's request (smooth ceiling fill in OpenCV; the original upload is in the session uploads if ever needed); duotone wash (olive→tan, `mix-blend-mode:overlay`, opacity 0→.18 — kept light because the cover is bright); radial veil (brown .45 at the edges); two solid olive panels (52% wide each) meeting in the middle so the hero starts **closed**; two accent dots at centre; wordmark `<h1 class="mark">` split into `<span>Halapeno</span><span>Homes</span>`; corner metadata = "Ahmedabad" top-left and "Scroll to open" bottom-right only. On scroll (eased progress `e`): panels translate ±115%, image scale 1.18→1, duotone rises, dots travel to opposite corners, wordmark scales up (≤1.34) while letter-spacing tightens, drifts up 14vh so the open title sits over the ceiling, above the sketched sofa, and the halves travel outward, clamped to page padding; **its colour fades cream → brown `#543e2c` between e=.25 and .70** because the cover is bright and cream would vanish on it. Everything is bound to scroll position → fully reversible.
2. **Statement fold** — outlined index "01", label "What Halapeno Homes means", the opening line only (see §4e), circular photo (`.orb`, entrance) off the right edge drifting with scroll.
3. **Homes** — label "Our homes · Ahmedabad", the privacy headline + "Come experience it yourself." link (§4e); on the right the **throwable card deck** (two-way: drag/swipe left or → = next, right or ← = previous; dots clickable; `tabindex=0`; `touch-action:pan-y`). 9 cards: bedroom night · entrance · bedroom day · floor-plan type card "Two rooms. Four people." · dining · wardrobes · living room ("Finishing now — this is the design") · "A gated society" type card · "Next home, Ahmedabad." waitlist CTA.
4. **Gallery** — see §4e.
5. **Tell us what we missed** — see §4e. Roster rows inside the box: Curfew "come & go freely" (placeholder wording, owner to confirm) · Housemates handpicked & verified, 4 per flat · Rooms two bedrooms, bath attached, 2+2 · Living a projector wall · Society gated, pool & gym, clubhouse access · Security biometric lock & CCTV, 24×7 · Included housekeeping & Wi-Fi, in the rent · Pricing a predefined contract, 0 surprise increments.
6. **Close** — headline "Come see if it *feels like ghar.*", the independent-operator disclaimer (fixed wording, do not change), "WhatsApp us" + "Email", footer strip (Instagram · Email · List your flat · ©), then the wordmark full width (JS-fitted, never cropped).

**Motion rules:** hero/orb bound to scroll (reversible). Entry reveals (`.rv` → `.in`) fire once via IntersectionObserver and never un-reveal; they only exist under `html.js-motion`, added only when `prefers-reduced-motion` is not set, so reduced-motion and no-JS renders are the finished page (verified: fold h2 opacity 1 under reduced motion). No horizontal overflow on 390px (verified).

**Nav:** fixed 58px, translucent olive with 14px backdrop blur and bottom hairline; wordmark 15px with a tan trailing period; uppercase 10.5px links (Gallery · What's included · Contact) turning tan on hover; one cream pill button "Book a viewing" → `#book`; burger + full-screen brown menu under 960px; ≤640px a fixed bottom bar (Book a viewing · Gallery).

## 7. Code layout and how to work on it

Repo: https://github.com/mananshah14/halapenohomes-website (public, branch `main`, GitHub Pages deploy-from-branch at root, `CNAME` = halapenohomes.com, Cloudflare DNS — see `DEPLOY.md`). Live: https://halapenohomes.com. Claude.ai preview artifact (same URL every version): https://claude.ai/code/artifact/902423a8-45d6-406e-a018-418d797637d4

```
index.html            built output — DO NOT hand-edit; regenerated by src/build.py
assets/               fonts/ (Chillax 400 + 600 WOFF2), hero + deck squares (sq-*.jpg), gallery full-frames (g-*.jpg),
                      walk.mp4 + walk-poster.jpg, og-image.jpg, living-after/before.jpg
src/template.html     THE single source: <title>/meta/<style>/markup/<script>; images as {{IMG:name.jpg}}, video as {{VID:name.mp4}}
src/build.py          → index.html (relative asset paths) and src/dist/halapeno-artifact.html (everything base64-inlined, no doctype, for the artifact)
src/test.py           Playwright checks (older; the quick loop below is what was used for v5/v6)
CNAME, .nojekyll, README.md, DEPLOY.md, CLAUDE.md
```

**Loop for every change:** edit `src/template.html` → `python3 src/build.py` → serve the repo over `python3 -m http.server` and run Playwright (Chromium) at 1440×900 and 390×844: no page errors (file:// font CORS and the blocked Google-Fonts tunnel are sandbox noise), `scrollWidth === clientWidth`, every `a[href^="#"]` resolves, all `.rv` end up `.in`, the viewing form opens `wa.me/<CONFIG.whatsapp>?text=…`, and look at the screenshots → commit → push → republish the artifact from `src/dist/halapeno-artifact.html`. `src/dist/` and `*.png` are git-ignored.

**Everything editable lives in the `CONFIG` object at the bottom of `src/template.html`:**
```js
const CONFIG = {
  whatsapp: "919825518567",   // the owner's WhatsApp number (set 30 Nov 2026)
  instagram: "halapenohomes",
  email: "hello@halapenohomes.com",
  leads: "",     // Google Apps Script web-app URL — form leads + button clicks POST here (leads/Code.gs, leads/README.md)
  ga4: "",       // GA4 Measurement ID — loads gtag only when set
  clarity: "",   // Microsoft Clarity project ID — loads only when set
  cloudflare: "",// Cloudflare Web Analytics token — loads the beacon only when set (cookie-free page views)
  homes: [ { code:"HH·01", name:"S.G. Highway", area:"Ahmedabad" }, { code:"HH·02", name:"Next home", area:"Ahmedabad" } ],
};
```
**Analytics + leads (added 30 Nov 2026, all free, all off until the IDs are pasted):** `track(name, params)` sends an event to GA4 (`gtag`), Clarity and — for clicks — the leads sheet; events: `whatsapp_click{label}`, `viewing_request{how}`, `video_play`, `instagram_click`, `email_click`. `lead(data)` POSTs JSON (text/plain, no-cors, keepalive) to `CONFIG.leads`; the Apps Script in `leads/Code.gs` appends to a **Leads** tab (with a Status dropdown) or a **Clicks** tab and emails the owner on every lead. The form has a hidden honeypot field `company`; a filled honeypot is dropped silently. The form still opens WhatsApp pre-filled, then shows "Request sent". Setup steps for the owner are in `leads/README.md`.
Deck cards are the `CARDS` array in the deck IIFE (square ~900px crops in `assets/sq-*.jpg`). Gallery photos are plain `<figure>`s in `#gallery`. All WhatsApp links come from `data-wa="message"` attributes wired to `CONFIG.whatsapp`; the viewing form builds its own message.

**Conventions:** single static HTML, no framework, no build tools beyond `build.py`; CDN-free (sandbox egress blocks cdnjs/jsdelivr — vendor anything into `assets/`); Chillax 400/600 only + Pinyon Script (Google Fonts) for script accents; four brand colours only; never name the society or the flat; no prices; never say there is only one home.

**Pushing from a Claude session:** the owner supplies a GitHub token in chat; use it only as an `http.extraheader` on the push command (never write it to git config), and remind the owner to revoke it afterwards. The GitHub REST API is blocked through the sandbox proxy; `git push` to github.com works.

## 8. Superdesign status

- Owner installed `@superdesign/cli` and logged in **on his Mac** (team "Personal"); the `superdesign` skill is installed at `~/.agents/skills/superdesign` (symlinked for Claude Code).
- The Cowork cloud sandbox **cannot reach `api.superdesign.dev`** (org egress policy → 403), so Claude could not drive the CLI; the Mac folder-access request was also blocked. Fix: an Owner of the Plum-HQ Claude org allowlists `superdesign.dev` + `api.superdesign.dev` under Admin settings → Capabilities; or run from the Mac.
- Handoff package `halapeno-superdesign.zip`: `run.sh` (creates project, uploads 4 photos as brand/reference assets, imports the **v2** draft free of credits; `bash run.sh explore` branches 3 olive directions — spends credits), `halapeno-draft.html` (v2 formatted to Superdesign's draft contract: single root div, ids on every link, images inlined, Tailwind preflight off), `design-system.md` (**describes v2**: olive-dominant with extra tints — update to the §6 four-colour rule before reuse), `assets/`.
- Key CLI facts learned: `create-design-draft` takes ONE `-p`; variations only via `iterate-design-draft --mode branch`; `import-design-draft` is free; `--reference-id` passes image pixels; `extract-website` supersedes `extract-brand-guide`.

## 9. Version history (why things are the way they are)

- **v1** — generic coliving site, 3 cities, 6 fake homes, brown-led. Owner corrected: Ahmedabad only, olive, one house, ask questions first. Obsolete.
- **v2** — olive-led cinematic single page: GSAP hero reveal, parallax, word-by-word manifesto, before/after slider, interactive SVG floor plan with per-bed status, pinned horizontal "Life at Halapeno" gallery, Godrej amenities grid, sticky value cards, comparison table, 4-step process, FAQ, three-tap WhatsApp composer, floating WhatsApp button. Used extra olive tints and WhatsApp green. Owner then said: deck colours only, and the site must not read as single-house. Reusable pieces if wanted later: floor-plan SVG (drawn from the architect's layout), FAQ copy, WhatsApp composer.
- **v3** — the portal-hero spec in the four deck colours, six sections, copy rewritten to plural "homes" with a waitlist second entry. Deployed to halapenohomes.com.
- **v4** — Chillax self-hosted (400/600 only), society/flat names removed, no "twin-sharing", footer wordmark uncropped, mobile hero 150svh, two-way deck, the 14-point meeting list (§4b), real photos in the deck, one-day "step inside" photo hero (rejected, reverted).
- **v5** — research-led additions (§4d): terms panel, included/at-actuals, steps, FAQ, composer, sticky mobile bar, OG image.
- **v6** — Niraj Mehta review (§4e): bigger cream headings, privacy headline, Gallery tab with the walk-through video and full-frame photos, "Tell us what we missed." with the What's-included box and the Book-a-viewing form; before/after, terms panel, steps and composer removed.
- **v7 (current)** — second review round (§4f): entrance hero, illustration + even grid gallery, copy rules (no headcounts, sofa/TV living), "Book a visit", WhatsApp community, section tracking, favicon, analytics + leads live.

## 10. Open items — ask the owner, don't assume

1. WhatsApp business number (CONFIG still `919825518567` (set 30 Nov 2026 from the owner) — the viewing form and every button point at it), Instagram handle, email.
1b. The four IDs for `CONFIG.leads` / `ga4` / `clarity` / `cloudflare` once the owner follows `leads/README.md` (Apps Script deployment, GA4 property, Clarity project) — paste, rebuild, push.
2. (done 13 Dec 2026) Full walk-through film is live.
3. Logo in the header (`halapeno-homes-logo-transparent.png` exists; the site still uses the text wordmark).
4. Clean reshoot of the flat (pillow plastic, mattress label, kitchen and bathroom are unusable as shot); the living room once the projector wall is finished.
5. Wording of the Curfew row ("come & go freely" is a placeholder) and confirmation that the included / at-actuals and FAQ terms still match the agreement.
6. What "List your flat" in the footer should do.
7. Whether Superdesign exploration should go ahead (costs credits).
