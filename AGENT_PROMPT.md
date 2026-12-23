# AGENT PROMPT: Florist & Gift Delivery (Bouquet Builder, Dated Delivery, Gift Notes, WhatsApp Orders)

## Step 0: Work inside this folder
This `AGENT_PROMPT.md` is already inside the project folder `florist-gift-delivery/`. Write every file **inside this same folder**. Do not create another project folder.

```
florist-gift-delivery/
├── AGENT_PROMPT.md     # this file (leave it)
├── README.md           # how to customise (brand, flowers, prices, delivery zones, WhatsApp)
├── index.html          # landing (hero, occasions, ready bouquets, builder teaser, delivery, reviews, footer)
├── bouquet.html        # product details (reads ?id=...), size/add-ons, gift note
├── builder.html        # build-your-own bouquet: wrapper, stems, ribbon, note, live total
├── checkout.html       # cart, recipient details, delivery date/slot, sender, WhatsApp order
├── delivery.html       # delivery zones, slots, cut-off times, care guide
├── policy.html         # privacy, terms, refund/replacement, delivery policy (tabs)
└── assets/
    ├── CREDITS.md      # source + licence of every online image used
    ├── css/style.css   # design tokens (CSS variables), petal/paper effects, animations
    ├── img/            # fallback SVGs, logo, favicon, paper textures (SVG)
    └── js/
        ├── config.js   # brand, WhatsApp number, delivery zones/slots, cut-offs, storage keys
        ├── data.js     # bouquets, stems, wrappers, ribbons, add-ons, occasions, reviews
        ├── store.js    # shared cart + saved recipients store + toasts
        ├── app.js      # landing UI (filters, occasion tabs, scroll reveal)
        ├── bouquet.js  # single bouquet page: size, add-ons, gift note, add to bag
        ├── builder.js  # bouquet builder logic + live price + preview layers
        ├── checkout.js # checkout form + delivery scheduling + WhatsApp message
        └── delivery.js # zone/slot lookup + cut-off countdown
```

## Goal
A romantic, editorial **florist and gift delivery site**: hand-tied bouquets, box arrangements, preserved roses, plants, chocolate/cake add-ons, cards and small gifts. Customers browse ready bouquets, **build their own bouquet** (wrapper + stems + ribbon + note with a live price), add to a bag, and place an order with **same-day or scheduled delivery** in selected areas. Every order is confirmed **manually by the shop on WhatsApp** — the customer pays cash on delivery, bKash/Nagad, or bank, and sends the transaction ID in the same message. No backend, no payment gateway.

## Quality bar: this is a premium, sellable theme
This site is sold as a **commercial website theme**, so it must look and feel like a top template on a premium marketplace, not a quick demo.
- **Own visual identity.** Follow the design direction below exactly. It must not look like a generic Tailwind starter (no default blue, no everything-centred layouts, no same-size card grids everywhere). Use asymmetric layouts, overlapping elements, editorial type moments and generous whitespace.
- **Design tokens in one place.** Put colours, fonts, radius and shadows in `tailwind.config` (inline `<script>` before the Tailwind CDN config runs) **and** as CSS variables in `style.css`, so a buyer can rebrand the whole theme by changing a few values.
- **Typography.** Maximum two families. Fluid sizes with `clamp()`. Tight letter-spacing on large headings, comfortable line-height (1.6–1.7) on body text, max ~70 characters per line. Consider a fine serif for headlines with a clean sans for UI.
- **Spacing and depth.** 8px spacing rhythm, consistent radius, layered soft shadows, hairline borders. Sections breathe (96–128px vertical padding on desktop).
- **States.** Every interactive element has hover, `focus-visible`, active and disabled states. Design empty, error, loading and success states too.
- **Micro-interactions.** "Fly to bag" animation with badge bump and an "Added ✓" button state, petal drift on the hero (CSS only, very subtle, disabled with reduced motion), image fade-in, smooth drawer, animated toasts, bouquet preview layers cross-fading as options change. Animate only `transform` and `opacity`.
- **Mobile first.** Full-screen mobile menu with staggered links, sticky bottom action bar on detail pages, 44px minimum tap targets, no horizontal scroll at 360px.
- **Real content.** No lorem ipsum. Realistic Bangladesh-context copy, flower names (golap, rajanigandha, gladiolus, orchid, baby's breath), ৳ prices with Bangladeshi grouping, real Dhaka areas.
- **Consistency.** Header, footer, drawer, WhatsApp bubble and toasts look and behave identically on every page.
- **SEO and sharing.** Unique `<title>` and meta description per page, Open Graph tags, favicon (SVG), JSON-LD (`Florist` + `Product` on bouquet pages) with price range.
- **Accessibility.** WCAG AA contrast, semantic landmarks, `alt` text, `aria-label` on icon buttons, keyboard navigation, focus trap in drawer and modals, `Esc` closes overlays, respect `prefers-reduced-motion`.
- **Performance.** No heavy libraries. Lazy-load images, set `width`/`height` to avoid layout shift, size CDN images through URL parameters.

## Dual theme: light and dark (required)
Every page ships with **both a light and a dark theme** of equal quality. Neither may look like an afterthought.
- The palette in the design direction defines this theme's **default** mood. Design the other theme as a true counterpart with the same identity (same accent hues, tuned for contrast). It must not be a simple colour inversion.
- Tailwind `darkMode: 'class'` on `<html>`. All colours come from CSS variables (`--bg`, `--surface`, `--surface-2`, `--text`, `--muted`, `--border`, `--primary`, `--accent`, `--shadow` …) defined for `:root` and `.dark`, and mapped into `tailwind.config` colours, so components never hardcode a theme colour.
- **Theme toggle** in the navbar and mobile menu (sun/moon icon with a smooth rotate/morph animation). First visit follows `prefers-color-scheme`; the choice is saved in `localStorage` (`fl.theme.v1`) and shared by all pages.
- **No flash:** a tiny inline script in `<head>` (before CSS paints) applies the saved/system theme class. Theme changes cross-fade colours in ~250ms (respect reduced motion).
- Check both themes for: AA contrast, photo overlays, paper textures, shadows (soft glows in dark, real shadows in light), form fields, focus rings, the builder preview background, gift-note card, toasts, drawer, WhatsApp bubble, footer and the logo (provide light and dark variants).
- Set `<meta name="theme-color">` for both schemes and update it on toggle. Print styles (`@media print`) always use the light theme (the gift note/receipt must print cleanly).

## Tech rules (strict)
- Pure HTML, CSS, vanilla JavaScript. No frameworks, no build tools, no three.js.
- Tailwind CSS via CDN: `https://cdn.tailwindcss.com` (configure theme tokens with `tailwind.config`).
- Lucide icons via CDN, pinned: `https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js`. Call `lucide.createIcons()` after every dynamic render.
- Google Fonts: **"Fraunces"** or **"Playfair Display"** for headings, **"Inter"** for body, **"Hind Siliguri"** for Bangla words.
- Opens by double-clicking `index.html`, no server needed (no `fetch` of local JSON; data lives in JS files).
- Fully responsive (test at 360px, 768px, 1024px, 1440px).

## Proven patterns to reuse (reference theme)
A reviewed theme in this kit already solves the shop mechanics well: `shopkhana/` in this repo (branch `main`: https://github.com/SyedAmirAli/templates/tree/main/shopkhana) (read `js/store.js`, `js/checkout.js` and the scripts at the bottom of `index.html` and `product.html`). **Learn the patterns, do not copy its look, copy or brand.**
- **One shared store module** (an IIFE exposing a small API on `window`, e.g. `window.Store = { add, setQty, remove, clear, entries, count, subtotal, toast, onChange }`) used by every page, so the bag, badge and drawer stay in sync.
- **Line items can carry options.** In this theme each bag line is a bouquet with a `size`, `addOns[]`, `wrapper`, `ribbon` and `note`, so two lines with the same base bouquet but different options must stay separate. Give every line a stable `key` built from id + sorted options.
- **Event delegation with data attributes** (`data-add`, `data-inc`, `data-dec`, `data-remove`, `data-open-drawer`, `data-option`) on `document`, so dynamically rendered cards work without re-binding.
- **Safe storage:** versioned keys (`fl.cart.v1`, `fl.recipients.v1`), every `localStorage` read/write wrapped in `try/catch`, parsed data validated, unknown IDs dropped.
- **Escape every string** inserted with `innerHTML` through an `esc()` helper (names, gift notes, addresses).
- **Saved details:** a profile that pre-fills the sender form plus up to 6 saved recipients shown as pick-cards ("Send to"), de-duplicated by phone + address.
- **Forms:** 16px input text on mobile (prevents iOS zoom), correct `type`, `inputmode` and `autocomplete`, Bangladesh district `<select>`, inline errors in one error box that scrolls into view.
- **Overlays:** drawer/modal/menu share one scrim, lock body scroll only while any overlay is open, return focus to the trigger on close, `Esc` closes the top one.
- **Listing UX:** search with a removable query chip, live result count, filter reset, a designed "nothing found" state, "Show more" pagination, sort select.
- **Detail UX:** gallery with hover magnifier and full-screen viewer, tabs, related bouquets, a "recently viewed" strip from `localStorage`.
- **Engagement:** trust marquee that pauses on hover, cut-off countdown, testimonial slider, "load more" reviews.

## Images and video assets (important)
- **Search the internet and use copyright-free assets loaded straight from their CDN.** Do not download them.
- Allowed sources: **Unsplash** (`images.unsplash.com`), **Pexels** (`images.pexels.com`, `videos.pexels.com`), **Pixabay** (`cdn.pixabay.com`), **Mixkit** (free video). For avatars use Unsplash portraits or `i.pravatar.cc`.
- **Every asset must match its context.** Each bouquet photo must show the actual flower mix described (red roses are red roses, white lilies are white lilies, preserved roses are preserved). Occasion tiles need the right subject (birthday, anniversary, sympathy, congratulations, get well, newborn). The hero needs a soft, art-directed bouquet shot with room for type. Add-on items need their own matching photos (chocolate box, small cake, teddy, card, vase). Keep a consistent creamy, natural-light mood.
- Open every URL once to confirm it loads and shows the right subject. Add size parameters (`?w=900&q=80&auto=format&fit=crop`) so pages load fast.
- No assets from Google Images, brand websites, watermarked stock, or anything needing attribution you cannot give. No real brand logos.
- Every `<img>` needs `alt` text, `loading="lazy"` (except the hero), and an `onerror` fallback to a local SVG in `assets/img/`. Videos need a `poster` and `muted autoplay loop playsinline`.
- List every asset in `assets/CREDITS.md` (URL, source, what it shows, licence).

## Design direction: "Pressed Petal"
- Mood: quiet luxury, hand-made, a little nostalgic but modern. Think letterpress cards, tissue paper, dried petals and a shop that wraps everything by hand.
- Palette (light, default): paper `#FBF7F2`, surface `#FFFFFF`, ink `#221A1C`, muted `#7A6A6C`, hairline `#EBE0DA`, deep plum `#4B1F33` (structure), dusty rose `#D98B9A` (soft accent), olive `#6E7A4F` (fresh accent), gold `#B08A4B` (fine detail only).
- Palette (dark): base `#171113`, surface `#1F1719`, surface-2 `#271D20`, text `#F5EBE7`, muted `#B49EA3`, border `#382A2E`; plum brightens to a wine glow, rose stays but softer, gold becomes the leading detail colour. The dark theme should feel like an evening shop with warm lamps, not a black UI.
- Type: Fraunces (or Playfair) headlines with a light weight at large sizes and italic accents for single words; Inter for UI; small-caps letterspaced eyebrow labels ("HAND-TIED · DHAKA").
- Shape: soft 24px cards, oval image masks on occasion tiles, thin 1px rules, stamped circular badges. A subtle paper texture (inline SVG noise) at very low opacity on section backgrounds.
- **Hero signature:** a large asymmetric bouquet image in an arched frame, one italic headline word overlapping the image edge, floating price/occasion tags, and a thin "order before 4pm for same-day" strip. Petals drift slowly (CSS, subtle, reduced-motion safe).
- **Bouquet cards:** arch-topped image, name, short flower list, price, size chips (Classic / Grand / Luxe), quick-add. Hover lifts the image inside the arch and reveals the quick-add row.
- **Builder preview:** a layered composition (wrapper shape behind, stem cluster in the middle, ribbon band in front) rendered as stacked SVG/CSS layers, not photos, so options can change instantly; the finished bouquet photo appears next to it as a "reference look".

## Landing page sections (index.html)
1. Announcement strip: "Same-day delivery inside Dhaka for orders before 4:00 pm" with a live cut-off countdown.
2. Navbar: logo, links (Bouquets, Build your own, Occasions, Delivery, Care guide, About), **theme toggle**, search, bag icon with live count, **"Order on WhatsApp"**.
3. **Hero** (arched bouquet, italic headline, cut-off note, primary CTAs).
4. Trust marquee (hand-tied daily, fresh from the flower market, photo confirmation before delivery, free card message, replacement guarantee).
5. **Occasions:** tiles for Birthday, Anniversary, Love & Romance, Congratulations, Get Well, Sympathy, Newborn, Thank You — each filters the bouquet grid.
6. **Ready bouquets grid:** filters (occasion, flower type, colour, price band, size), search, sort (popular, price, newest), 12+ bouquets, quick-add.
7. **Build your own teaser:** three-step visual (choose wrapper → pick stems → add a note) with a "Start building" CTA and an example price.
8. **Add-ons:** chocolates, cake, teddy, scented candle, vase, greeting card — small horizontal scroller.
9. **Delivery:** zone cards (inside Dhaka, Dhaka suburbs, outside Dhaka via courier), slots, cut-off times, fee table, "photo before dispatch" promise.
10. **How it works:** 4 steps — Choose or build → Add recipient & date → Confirm on WhatsApp → Photo confirmation & delivery.
11. Reviews (name, occasion, bouquet, stars), Instagram-style gallery strip, care guide teaser, FAQ accordion.
12. **Big footer**.

## Data (data.js)
```js
bouquets: [{ id, name, nameBn, occasion: ["birthday","anniversary"], flowers: ["Red rose","Baby's breath"],
             colors: ["red","pink"], image, gallery: [], sizes: [{ key:"classic", label:"Classic", stems:12, price:2500 },
             { key:"grand", label:"Grand", stems:24, price:4200 }, { key:"luxe", label:"Luxe", stems:36, price:6500 }],
             addOns: ["choc-box","card"], badge: "Bestseller", description, care: "..." }]
stems:    [{ id, name, nameBn, color, pricePerStem, image }]        // builder
wrappers: [{ id, name, price, swatch, style: "kraft"|"blush"|"noir"|"sage" }]
ribbons:  [{ id, name, price, swatch }]
addOns:   [{ id, name, price, image, note }]
occasions:[{ id, label, image, blurb }]
zones:    [{ id, label, fee, slots: [], cutoff: "16:00", eta: "Same day" }]
reviews:  [{ name, occasion, bouquet, rating, text, date }]
```
At least 12 bouquets, 12 stems, 4 wrappers, 4 ribbons, 6 add-ons, 8 occasions and 3 delivery zones. Prices must be plausible for Dhaka and every bouquet needs three sizes.

## Config (config.js): the owner edits only this
```js
const CONFIG = {
  brandName: "YOUR FLOWER STUDIO",
  tagline: "Cut this morning. Wrapped by hand.",
  refPrefix: "FL",
  whatsappNumber: "8801XXXXXXXXX",     // international format, no + or spaces
  currency: "৳",
  shop: { address: "Shop address, Dhaka", hours: "09:00–21:00", phone: "01XXXXXXXXX" },
  delivery: {
    sameDayCutoff: "16:00",
    slots: ["10:00–14:00", "14:00–18:00", "18:00–21:00"],
    zones: [{ id: "dhaka", label: "Inside Dhaka", fee: 100, eta: "Same day" },
            { id: "suburb", label: "Dhaka suburbs", fee: 200, eta: "Same day / next morning" },
            { id: "outside", label: "Outside Dhaka (courier)", fee: 350, eta: "Next day, 24–48h" }]
  },
  builder: { minStems: 9, maxStems: 60, step: 3, cardFee: 0, noteMaxChars: 180 },
  payments: { cod: true, bkash: "01XXXXXXXXX", nagad: "01XXXXXXXXX", bank: { name: "Bank", account: "XXXX" } },
  storageKeys: { cart: "fl.cart.v1", recipients: "fl.recipients.v1", sender: "fl.sender.v1", theme: "fl.theme.v1" }
};
```
Never hardcode these values elsewhere. Read them everywhere through `CONFIG`.

## Bouquet page (bouquet.html?id=...)
- Gallery (hover magnifier, full-screen viewer with arrows/swipe), name + Bangla name, occasion tags, flower list, "what's inside" stem count, price.
- **Size selector** (Classic / Grand / Luxe) that updates price, stem count and the "this is roughly" vase note.
- **Add-ons** as checkboxes with prices (chocolate box, cake, card, vase, candle).
- **Gift note:** textarea with a character counter (`CONFIG.builder.noteMaxChars`), 4 starter templates ("Happy birthday…", "Congratulations…", "With sympathy…", "Just because…") and a live greeting-card preview.
- Delivery estimate widget: enter area → next available slot + fee.
- Sticky add-to-bag card on desktop; sticky bottom bar on mobile.
- Care instructions, delivery promise, related bouquets, designed "not found" state.

## Builder page (builder.html)
- Single-screen three-column builder on desktop, stacked steps on mobile.
- **Wrapper** swatches, **stem picker** (searchable, colour filter, quantity steppers, live stem count against `minStems` / `maxStems` with a clear message), **ribbon**, **gift note**, **add-ons**.
- Live total: stems × price + wrapper + ribbon + add-ons + delivery fee (shown separately), with a line-by-line breakdown in a mono-ish styled ledger.
- **Preview panel:** layered CSS/SVG composition that changes instantly (wrapper colour/shape, stem colour clusters, ribbon band), plus "reference look" photo and an "Add 2 more stems to fill the recipe" nudge.
- "Save this recipe" to `localStorage` so the visitor can return, and "Add to bag" with the full option set. Builder output is a bag line with `type: "custom"`, `stems: [{id, qty}]`.
- Empty/error states: too few stems, unbalanced recipe, note over limit.

## Checkout page (checkout.html)
- **Bag review:** each line shows the bouquet (or custom recipe), size, add-ons, gift note preview, unit price, quantity, remove; designed empty state.
- **Recipient step:** name, phone (valid BD `01XXXXXXXXX`), full address, area select (from zones), landmark, delivery date (min today, max +30 days) and slot; block past slots and same-day orders after the cut-off with a clear message and the next available date.
- **Sender step:** your name, phone, email optional, "don't show the price on the card" toggle, gift note confirmation.
- **Payment step:** cash on delivery, bKash/Nagad with a transaction ID field, or bank transfer; never collect PINs or card numbers.
- Saved recipients (max 6) as pick-cards; save sender details; totals with delivery fee and any card fee; one error summary box.
- On submit: build the WhatsApp message, show a success screen with the reference ID, the delivery date window, a copy button and "Open WhatsApp again". Clear the bag.

## WhatsApp handoff and bubble
- Every order opens `https://wa.me/<CONFIG.whatsappNumber>?text=<encodeURIComponent(message)>` in a new tab. Nothing is sent until the customer presses send in WhatsApp. The owner confirms and manages everything **manually** on WhatsApp.
- Message shape (skip empty optional fields, keep under ~1,800 characters):
  ```text
  💐 NEW FLOWER ORDER — Ref: FL-261205-M4P8

  👤 Sender: ... · 📞 ...
  🎁 Recipient: ... · 📞 ...
  📍 Area: Dhanmondi, Dhaka · Address: ... · Landmark: ...
  🗓️ Delivery: Sat 6 Dec · 14:00–18:00
  🏷️ Occasion: Anniversary

  🛒 Items:
  1. Blush Rosé — Grand (24 stems) + Chocolate box, Greeting card — ৳4,800
  2. Custom bouquet — 15 stems (red rose ×6, white lily ×6, eucalyptus ×3) · Kraft wrap · Wine ribbon — ৳3,150

  💌 Note: "Happy anniversary, Ammu."
  💳 Payment: bKash · TrxID: ...
  Subtotal ৳7,950 · Delivery ৳100 · Total ৳8,050
  ```
- Every submission gets a **reference ID** (prefix + date + 4 random characters), shown on the success screen and at the top of the message. Save the last 20 submissions locally as a simple history.
- Success screen: animated check, reference ID, delivery window, "Open WhatsApp again", "Continue shopping".
- Next to the send button: a line saying nothing is charged on the website, plus links to the refund/delivery tabs of `policy.html`.
- **Floating WhatsApp bubble** on every page: fixed bottom-right, WhatsApp green, soft pulse ring, tooltip ("Need it today? Message us") on hover and once after 4s on first visit. It must never overlap back-to-top, toasts or the mobile sticky bar.

## delivery.html
- Zone table with fees, ETAs, cut-off times and postcodes/areas; a searchable area lookup ("Do you deliver to …?").
- Slot list per zone, a live cut-off countdown, holiday notice placeholder.
- Flower care guide (water, trim, cool spot, avoid direct sun, remove wilted petals) with icons.
- Corporate/wedding enquiry block that opens WhatsApp with a prefilled message.

## Big footer
Rich, multi-column footer (a selling point of the theme):
- Brand column: logo, short about text, social icons (Facebook, Instagram, YouTube, TikTok, WhatsApp).
- Shop column (bouquets by occasion), Build column (build your own, gift notes, add-ons), Help column (delivery, care guide, refund/replacement, FAQ, track by WhatsApp).
- Contact column: WhatsApp (click to chat), phone, email, address placeholder, hours, delivery cut-off.
- A "How it works" mini strip and a WhatsApp CTA ("Send us a reference photo for a custom bouquet").
- Bottom bar: copyright with auto year, links to `policy.html` tabs, payment chips as styled text (no real logos), back-to-top button.

## policy.html and README.md
- `policy.html` tabs: Privacy, Terms, Refund & replacement (perishable flowers, 24-hour complaint window, photo evidence), Delivery, Cancellation, Substitution policy (seasonal flower swaps of equal value).
- `README.md`: theme overview, file map, how to change brand/colours/fonts, how to edit bouquets/stems/prices, how to change zones, slots and cut-offs, how the builder and cart keys work, how WhatsApp ordering works, image sources and a short "sell this theme" checklist.

## Quality checklist (verify every item before finishing)
- [ ] All files inside `florist-gift-delivery/`; works by opening `index.html`; no console errors.
- [ ] Bag keys keep differently-configured bouquets on separate lines; quantity and totals stay correct after edits.
- [ ] Builder enforces min/max stems, shows a live breakdown, previews instantly and survives a page reload.
- [ ] Same-day cut-off, past dates, past slots and outside-Dhaka ETAs are handled with clear messages.
- [ ] Gift note length limit, templates, preview and "hide price on card" toggle all work.
- [ ] WhatsApp message matches the shape above, includes the reference ID and stays under the size limit.
- [ ] Both themes polished; toggle saved across pages; no flash; system preference respected.
- [ ] Images match context, load, have fallbacks and complete credits.
- [ ] Meta, Open Graph, JSON-LD, favicon, README and policy complete.
- [ ] Layout checked at 360px, 768px, 1024px, 1440px; no horizontal scroll; keyboard, reduced motion and print styles respected.

## Output
Build in this order: `index.html` → `bouquet.html` → `builder.html` → `checkout.html` → `delivery.html` → `policy.html` → `README.md`. Write files in full (no TODO placeholders). Finish with a short guide to editing bouquets, stems, prices, delivery zones, cut-off times and WhatsApp.
