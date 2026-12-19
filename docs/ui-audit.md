# RALS storefront audit and phased work

Preserve the existing layout, grids, black/white/lime palette, rectangular controls, DM Sans and Space Grotesk. No service, route, payment, authentication or business rule edits. Each phase needs separate approval. Do not commit automatically.

## Phase 0 · baseline verified

The deploy workflow creates src/assets/runtime-config.js from a deployment variable. The local asset directory is absent. ApiService declares the window property but reads a fixed public URL instead. A missing script is separate from catalog availability. Both public GETs (products and hero-banner) returned 200 and allowed http://localhost:4200. The previous preview used a different origin. This suggests CORS as a possible cause, without proving it. The sandbox proxy also blocks direct HTTP.

Run npm start and open http://localhost:4200 with access to the public backend. Do not add credentials or change production config. A missing runtime asset can produce a console error locally. For these captures the preview served an empty runtime script in memory from localhost:4200, bundled the existing Angular templates with installed esbuild and Angular JIT, and blocked the payment SDK. No catalog mocks or account used. In isolated Chrome storage, rals_favorites held the first three public products and sessionStorage rals_cart held one available variant of oxford-brown. No checkout submitted.

Widths 320, 390, 768 and 1440 at 850px height, DPR 1, mouse desktop viewport emulation. Capture home, product, cart, wishlist, checkout, login and register after loading images. The scrollbar takes 15px where present. Compare identical widths and scroll positions. The bag count extends outside its icon intentionally. Check horizontal overflow separately. Live catalog and image timing can change.

## Audit tracker

|Phase and area|Findings and priority|Plan and regression checks|
|---|---|---|
|1 shared CSS|TY01–04, SP01–04, AX01–04, MI01–06, CSS01–06. High for small text, focus, contrast and tiny controls|Target existing customer selectors. Check 7px announcement and dots, 8px metadata, 10–11px search/sort, missing search outline, disabled hover and reduced motion. Protect admin and avoid grid changes.|
|2 discovery|H01–07, HM01–07, PR01–05, BN01–03, PL01–09, PC01–12. High for campaign height, fallback errors and selection|Verify sticky offsets, hero wrapping, campaign proportions, filter scrolling, gallery keyboard behavior and skeleton alignment. Preserve image crops and product events.|
|3 shopping|PD01–10, CT01–08, WL01–05, CH01–13. High for mobile checkout, purchase clarity and keyboard access|Inspect viewer focus, stock and variant states, fixed bag clearance and tablet fields. Review mobile summary pushing form down. Preserve prices, inventory, cart and payment behavior.|
|4 accounts|AU01–07, AC01–05, FT01–06. High for accessible errors and destinations|Review auth mode copy, autofill, alerts, order history, long addresses and footer targets. Test authenticated states separately.|
|5 verification|RS01–06, PF01–10, AX05–10. High for responsive stability and asset sizing|Test real touch devices, zoom, reduced motion, long strings, slow images, keyboard journeys and production Web Vitals. Compare admin separately. Avoid broad CSS cleanup.|

Functional review only, outside the visual changeset — runtime URL consumption, missing new-arrivals target, placeholder contact address, actual totals and coupon support, viewer focus containment, explicit smooth scrolling in store.component.ts, and payment SDK loading. Never hide errors. No later phase approved.

## Phase 1 · CSS complete, pending owner review

Only src/styles.css changed in application code. Shared type and caption tokens, supported heading weights, darker secondary text, aligned controls and spacing, separated admin defaults, scoped focus, hit areas, transitions and motion preferences. TY01–04, SP01–04, AX01–04, MI01–06 and CSS01–06 received targeted work. SP01–04 and CSS04–05 remain partial. No empty-state redesign, general breakpoint rewrite or wholesale legacy removal. MI06 covers CSS only. Retain existing reduced-motion shimmer and transition safeguards.

|320px Chrome sample|Before|After|
|---|---|---|
|Announcement|7px type in 27px|10px in 42px|
|Header icon|23 × 23|40 × 44|
|Search / sort type|11 / 10px|14 / 13px|
|Product category|8px #888|11px #606060|
|Gallery button|7 × 7|28 × 28 around a 7px dot|
|Form value|12px|16px|
|Footer links|10px|12px|

Production npm run build passed (521.56 kB raw initial). No test script, Angular test target or spec files. git diff --check passed. PostCSS review found no new repeated selector/property pairs in the same media context. Final cleanup touched only redundant admin declarations after browser captures.

All 28 updated captures loaded images, with no document overflow, tested content clipping, measured sibling collisions or document height changes over a 200ms settled interval. This does not measure load-time CLS. First 14 Tab stops on home and login at 320px had visible focus and unobstructed center points. Emulated reduced motion gave auto scroll behavior and 0s transitions. No live payment, authenticated/admin visual run or physical device test.

Known issue CT08 — with an item in the bag at 320 × 850 the fixed bar now crosses the category row in the opening viewport. Scrolling reveals it and keyboard focus has clearance. Check persistent bag placement and safe areas in subsequent work. Larger fields and labels increase page height. No Phase 2 implementation authorized.

## Phase 2 · storefront refinement and CT08

Phase 1 conditionally approved. Phase 2 implementation complete for review. Stop here until Phase 3 approval. No commit or push.

- H01–07 retained Phase 1 announcement and control improvements. Added a labeled navigation landmark, header link names, avatar and logout alignment, signed-in spacing and a collection scroll offset.
- HM01–07 adjusted existing shade, fluid hero height and type, exposed the existing fallback as a status and treated the static index and duplicate photo as decorative. Kept all content. The public hero returned no visible copy in this run. The error capture shows the existing fallback headline and CTA.
- PR01–05 and BN01–03 bounded the campaign photo independently of its intrinsic height, positioned the crop to keep the face, refined offer spacing and aligned benefits. Preserved promotion, photos and section order.
- PL01–09 retained the Phase 1 search focus treatment, added SVG and accessible name, pressed categories, compact filter spacing and error/empty semantics. Technical error wording is still produced in TypeScript.
- PC01–12 retained the Phase 1 dot hit areas. Separated the keyboard link from its gallery buttons, preserving existing click, key, swipe and gallery callbacks. Added contrast, wrapping and matching skeleton space. Fine-pointer hover scales to 1.03. Unusually long names and sale rows intentionally expand instead of truncating details.
- FT01–03, FT06 and CT08 improved footer tap spacing and hover. A populated store scrolls inside app-root above the existing fixed bag. Its reserved strip includes the bottom safe area. Empty stores and other routes retain normal document scrolling. Test any future window-scroll code against both states. Existing checkout navigation still goes to /cart.
- No services, TypeScript, dependencies, destinations or business rules changed. HM01, HM05 and PL09 remain partial where changing source messages or adding real slide behavior would require separate approval. Programmatic smooth scrolling from chooseCategory remains unchanged.

### Review evidence

Phase 0 and Phase 1 captures remain in before and after. The catalog sheet uses their original populated-bag captures and Phase 2's unobstructed empty-bag full page. Use bag-, filters- and footer- for populated views. Identical public product records are not guaranteed across sessions.

|Width|Phase 1 campaign height|Phase 2 campaign height|
|---|---:|---:|
|320|723px|679px|
|390|709px|691px|
|768|657px|484px|
|1440|719px|389px|

Measured Phase 1 CSS in isolated Chrome. Phase 0 campaign was also 719px at 1440. At 320, filter scroll excess fell from 55px to zero and a standard skeleton and card both measured 231px. The bag had 12px clearance at all 13 widths and 46px below it with a simulated 34px safe area.

Tested the existing Angular dev server on localhost:4200 with isolated Chrome and nine public products. No payment submissions or server writes. Widths 320, 360, 375, 390, 414, 430, 600, 768, 820, 1024, 1280, 1440 and 1920 at height 850. Verified empty and populated bags and 2/3/4-column grids. No measured horizontal overflow, checked sibling collisions, clipped controls, missing images or settled height changes in the final 64 layout samples. Settled interval 150ms. Layout shift values are cumulative observations per navigation across resizes, not independent production CLS results. Some movement occurred on registration and product detail. The live catalog did not include all stock, sale and name combinations. Fixture and skeleton screenshots use ephemeral Angular view state on live products. Header variants used local-only customer and admin display records, without credentials. Admin shell inspected with API traffic blocked.

Search returned six Oxford matches, no-match state rendered, categories returned 8/1/0/9 and both price sorts ordered correctly. Gallery click, touch swipe, keyboard product opening and bag link passed. First 24 Tab targets tested at 390px were unobstructed. Emulated reduced motion gave auto CSS scrolling and zero-duration image transitions. Cart, checkout, wishlist, login, registration and product detail sampled at 320/390/768/1440. No physical device, live authenticated or payment tests.

Production build passed, 522.17 kB raw initial (125.47 kB estimated transfer). No configured unit test target. Fresh diff review and git diff --check passed. PostCSS selector/property comparison found no new duplicate pairs in a matching media context. No production performance benchmark.

Touch checks at 320, 360, 375, 390 and 430px by 720px found zero covered target centers after scrolling each control into view. Category scrolling settled about 80px below the top at every width.

## Phase 3 · product and purchase experience

Phase 2 reviewed and complete. CT08 was already resolved. Rechecked at 320, 360, 375, 390 and 430px with a populated bag. Clearance stayed at 12px, there was no horizontal overflow, and footer links were above the bag. No changes to the CT08 rules.

Phase 3 complete for review. Stop until Phase 4 approval. No commit or push.

- PD01–05 and PD07–10. Matched gallery skeleton geometry, reduced the image fade, stabilized the enlarged image box, improved selected thumbnails and variant states, stock text, descriptions, prices, quantity controls and error feedback. PD06 verified opening and Escape. Full focus trapping and restoration require separate interaction approval.
- CT01–07. Reused header icons and existing skeleton styles, tightened cart rows, improved quantity and removal targets, added product-specific accessible names, and refined price, stock and summary hierarchy. CT08 verified only.
- WL01–05. Shared empty-state presentation, smaller mobile heading, improved saved-product typography, separated the keyboard link and removal action, kept the existing fallback URL and reserved image ratio. An unavailable remote placeholder can still leave a blank image area.
- CH01–03 and CH07–13. Compacted mobile summary without dropping content. Widened tablet fields, added shipping autocomplete and phone/PIN keyboard hints, touched-field borders, payment selection and focus, visible busy-state styling, status and alert semantics. CH04–06 deferred. The generic summary, shipping, coupon wording and amount presentation remain unchanged.
- Application files changed in this phase are src/styles.css and the product-details, cart, favorites and checkout HTML templates under src/app. No TypeScript or integration changes. Original comparison files are untouched.

### Before and after

Captured a fresh Phase 2 baseline on the running Angular server, including a populated cart and both empty states. Earlier Phase 2 evidence only had an empty cart.

|Measurement in CSS pixels|Phase 2|Phase 3|
|---|---:|---:|
|Delivery form top at 320|735|540|
|Delivery form top at 390|698|546|
|Checkout summary height at 390|388|264|
|Paired field width at 768|152|193|
|Cart quantity group height at 390|42|46|
|Wishlist removal target at 320|30|36|
|Empty cart panel height at 390|465|338|
|Empty wishlist panel height at 390|462|339|

### Verification and review

Chrome at 320, 360, 375, 390, 414, 430, 600, 768, 820, 1024, 1280, 1440 and 1920px wide by 850px high. Public Oxford Brown product and local cart and wishlist. 78 standard layouts and 52 fixture layouts with no detected document overflow, sampled sibling overlap, clipped controls or height changes over 120ms after settling. Product detail still had some movement during loading. Layout shift observer sums across a navigation and resizing are not field CLS measurements.

Interaction checks covered thumbnail, swipe, zoom, Escape, variant selection, minimum and maximum quantity states, checkout disabled with unavailable stock, guest login redirect, local cart increments, decrements and removals, wishlist removal and keyboard navigation, retry, long form values, required states, both payment choices, busy and reduced motion. Used temporary component or local-storage fixtures for unavailable cases and a customer display record for local-only controls. No credentials, order creation, payment or production writes. Physical devices and live authenticated checkout remain unverified.

Fresh review corrected shared order-card padding, differentiated selected and hovered thumbnails, and removed a misleading out-of-stock label before color selection. Rechecked affected keyboard, retry, loading and error states. Compared all 34 Angular event bindings against the baseline. No handlers lost, no new duplicate selector/property pairs within media contexts. git diff --check and production build passed. 527.90 kB initial raw, 126.22 kB estimated transfer. No unit test target configured.

Separate decisions needed for checkout data and coupon rules, modal focus management and any catalog corrections. The live Oxford Brown color values are brown and brwon. Preserve distinct variant IDs until reviewed.

## Product Details Page reference implementation

- PD01–05. Widened the PDP and aligned the portrait gallery with product information. Multi-image products use a vertical rail from 992px and a horizontal strip below that breakpoint. A single photo takes the full gallery column. The image viewer, overlay arrows and swipe reuse the existing gallery state.
- PD06. The image viewer now uses a native modal dialog. Tab stays within the viewer, arrow keys change images, and Escape returns focus to the opener. The existing fallback is also used for failed gallery requests.
- PD07–10. Added stock and variant presentation, placed quantity, bag and favourites together, and reused the store’s existing shipping, returns and checkout copy. Both heart controls use the existing login gate and wishlist state. Size selection, cart limits, stock calculations and account behavior are unchanged.

### Verification and limits

Compared the desktop render with the supplied reference and captured before and after views at 390, 820 and 1440px. The screenshots and browser results were stored outside the repository. Linen has one catalog photo, one colour and four size options. Oxford Brown provided the public multi-image gallery. Local browser fixtures covered additional colours, unavailable sizes, long descriptions, discounts, missing images and the loading and error states. There is no catalog video field or verified size guide in the application.

Isolated Chrome checked 320, 360, 375, 390, 414, 430, 600, 768, 820, 1024, 1280, 1440 and 1920px. It found no page-level horizontal overflow, clipping, overlapping purchase controls or height changes after settling. This is a settled layout check. The skeleton uses a single-image reserve before gallery data arrives, so multi-image products can resize at load.

Keyboard navigation, focus restoration, touch swipe, both favourite controls, guest login routing, variant validation, quantity limits, local bag updates and reduced motion passed. No production writes or payments were performed. Visual review corrected the minus, rupee and viewer glyphs. The PDP stylesheet has no repeated selector/property pairs within the same media context. Production build and `git diff --check` passed. No Angular test target is configured.
