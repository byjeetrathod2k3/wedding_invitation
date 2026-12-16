# Reference Video & Kankotri Analysis

## 1. Reference Video Inspection (`WhatsApp_Video_2026-12-15_at_10.09.35_AM.mp4`)

- **Dimensions & Duration**: `1280x720` (`30 fps`), `71.52s` total (`71` frames extracted at 1 fps into scratch `ref_frames/`).
- **Important Exclusion**: Browser chrome, Netlify badge, and left-pane VS Code editor visible in the screen recording are explicitly excluded from the reconstructed website.

### Observed Section-by-Section Visual Breakdown

| Video Timestamp | Frames | Reference Section | Background & Palette | Key Layout & Visual Elements | Animations & Interactions |
|---|---|---|---|---|---|
| 00s–02s | `001–002` | Opening Envelope Curtain | Deep maroon radial vignette (`#5c0d11` -> `#490C14`) | Subtle radial white/gold mandala behind a horizontal ivory paper envelope (`4` flaps with soft shadow), scalloped circular red-and-ivory wax seal, eyebrow text above, couple names + click prompt below | Click/tap/Enter opens seal, rotates upper flap, fades curtain smoothly into Hero |
| 02s–08s | `002–008` | Wedding Hero | Warm golden-brown bokeh mandap depth (`#6b431c` / `#490C14`) | Hanging brass diyas top-left & top-right; large centered rotating translucent mandala behind typography; eyebrow `॥ શુભ વિવાહ ॥`; large couple display names + italic gold ampersand/conjunction; subtitle; bottom scroll cue; right-side vertical section dots | Masked/vertical entrance reveal; slow mandala rotation; gentle diya sway |
| 09s–17s | `009–017` | Bride Introduction | Warm ivory (`#FAF5E8` / `#F4EAD4`) | Top-left marigold-and-gold corner toran; bottom-right standing marigold/brass pillars; 2-column split (Left: ornate scalloped red-gold arched portrait card; Right: eyebrow, large serif/display name, English italic subtitle, heartfelt intro) | Soft portrait scale/clip reveal; subtle parallax on scroll; responsive centered stack on mobile |
| 18s–27s | `018–027` | Groom Introduction | Deep royal maroon (`#8B101A` -> `#650C15`) | Top-right hanging brass diya; bottom-left standing marigold/brass pillars; mirrored 2-column split (Left: cream/gold text block; Right: matching scalloped arched portrait card) | Complementary reveal & subtle parallax; balanced spacing |
| 28s–38s | `028–038` | Family Introduction | Warm ivory (`#FAF5E8`) | Left & right symmetrical faded mandala watermarks bleeding off edges; centered eyebrow + 3-dot gold divider; two balanced columns separated by thin vertical gold line; bottom gold floral flourish | Staggered column text reveals on scroll |
| 39s–48s | `039–048` | Wedding Date & Live Countdown | Deep royal maroon (`#8B101A`) | Hanging brass diyas top-left & top-right; centered eyebrow + large heading + gold ornament; 2-column grid (Left: elevated ivory calendar card with giant numeral date, Vikram Samvat pill, weekday; Right: countdown label, 4 glass-bordered boxes for Days/Hours/Minutes/Seconds, time & Add-to-Calendar pill button) | Live 1-second tick in `Asia/Kolkata`; Google Calendar + `.ics` download |
| 49s–54s | `049–054` | Interactive Kankotri Letter | Warm ivory (`#FAF5E8`) with standing marigold pillars bottom-left/right | Centered heading; large maroon horizontal envelope with gold dashed trim & centered golden wax seal (`ખોલો`). On click: flap opens, ivory double-bordered Kankotri letter rises with Ganesh/kalash crest, HTML Gujarati invitation text, couple pill badge, date/venue, and close button | Multi-stage GSAP/CSS 3D flap rotation + letter extraction + toggle close |
| 55s–58s | `055–058` | Ceremony Timeline | Warm ivory (`#FAF5E8`) with central faint mandala & botanical leaves at bottom corners | Vertical central gold line with numbered gold circular nodes (`૦૧`, `૦૨`...); alternating left/right cream cards with maroon date-time pill, Gujarati title, English subtitle & venue, description | Scroll-triggered progressive line draw + alternating card reveals; single-column left-rail on mobile |
| 59s–64s | `059–064` | Memories & Photo Gallery | Sandstone/ivory (`#F4EAD4`) with top green botanical accents | Rows of hanging Polaroid cards on taut gold strings with top brass clips, slight natural tilt (`-2deg` to `+2.5deg`), soft shadows, captions; clicking opens dark maroon fullscreen lightbox with Prev/Next, keyboard & swipe navigation, Close button | Subtle gentle swing hover; accessible fullscreen modal lightbox |
| 65s–68s | `065–068` | Wedding Venue | Warm ivory (`#FAF5E8`) with top marigold corner garlands & bottom standing brass pillars | Centered heading; elevated split ivory card (Left 40%: venue badge, eyebrow, name, full address, Get Directions CTA; Right 60%: lazy-loaded interactive Google Map + share action) | Lazy-loaded map iframe with clean placeholder & fallback link |
| 69s–71s | `069–071` | Closing Invitation | Deep royal maroon (`#8B101A` -> `#490C14`) | Hanging brass diyas top-left & top-right; centered closing message, couple names, custom wedding emblem/monogram, date pill, share & Replay-from-top CTA, footer | Gentle floating marigold petals & golden glow |

## 2. Gujarati Adaptation & Enhancements Beyond Reference

1. **Added Section 03 — Divine Blessings (`દૈવી આશીર્વાદ`)**: Respectful ivory temple-arch section featuring Lord Ganesha (`॥ શ્રી ગણેશાય નમઃ ॥`) and Bhagwan Swaminarayan (`॥ શ્રી સ્વામિનારાયણ નમઃ ॥`) + Kuldevi invocation (`॥ જય બુટભવાની માં ॥`), directly aligned with Page 2 of the confirmed Gujarati Kankotri PDF.
2. **Added Section 11 — Cinematic Wedding Garden Experience (`મંગલ ઉદ્યાન દર્શન`)**: Heritage palace garden & marigold mandap atmospheric interlude with separate landscape (`16:9`) and portrait (`9:16`) compositions and gentle parallax/petal drift.
3. **Confirmed Kankotri Data Integration**:
   - **Groom**: ચિ. આકાશ (`Akash Ankolia`), son of અ.સૌ. કુંદનબેન તથા નવનીતભાઈ ગોરધનભાઈ આંકોલિયા (`અમરાપુર-ધાનાણી`), welcomed by ગોરધનદાદા તથા ભાનુબા.
   - **Bride**: ચિ. પલક (`Palak Ramani`), daughter of ગં.સ્વ. રશ્મિકાબેન તથા ગૌ.વા. વિનુભાઈ જેરામભાઈ રામાણી (`વાઘણીયા-નવા, હાલ અમદાવાદ`).
   - **Dates**:
     - **28 January 2027 (Thursday / ગુરુવાર)**: મંડપ મુહૂર્ત (12:00 PM), હલ્દી-પીઠી (3:00 PM), સ્વરૂચી ભોજન (7:00 PM), રાસ-ગરબા (9:00 PM).
     - **29 January 2027 (Friday / શુક્રવાર — સવંત ૨૦૮૩ પોષ વદ ૮)**: જાન પ્રસ્થાન (4:00 PM), હસ્ત મેળાપ / શુભ વિવાહ (6:30 PM).
   - **Venue**: રંગોલી ફાર્મ, આર.કે.સી. ઈન્ફ્રાની બાજુમાં, કઠવાડા, અમદાવાદ (`Rangoli Farm, Next to R.K.C. Infra, Kathwada, Ahmedabad`).
   - **Bilingual Toggle (`ગુજરાતી` / `English`)** + Gujarati & English serif/sans typography pairing (`Noto Serif Gujarati`, `Rasa`, `Noto Sans Gujarati`, `Cormorant Garamond`, `Playfair Display`, `Great Vibes`).
   - **Interactive Family Lineage (`વંશાવળી` & `મોસાળ/ભાણેજ/ટહુકો`)** drawer/modal or structured cards inside Section 06 so guests can view all confirmed family elders, invites (`નિમંત્રક` with phone links), `મોસાળ પક્ષ`, `ભાણેજ પક્ષ`, and the joyful children's `ટહુકો` from Pages 1–4 of the PDF!
   - **Optional Ambient Traditional Music**: Floating mute/play button with smooth Web Audio / synthesized Raag Yaman / Shehnai-Santoor ambient track (`fade-in/fade-out`, zero forced autoplay).

## 3. Section-by-Section Implementation Checklist

- [ ] Section 01: Fullscreen Cinematic Envelope Curtain (4-layer SVG/CSS envelope, wax seal release, flap 3D rotateX, skip intro button, keyboard accessible)
- [ ] Section 02: Grand Wedding Hero (Desktop 16:9 & Mobile 9:16 mandap backdrop, hanging brass diyas, rotating mandala, Gujarati headline & scroll indicator)
- [ ] Section 03: Divine Blessings (Lord Ganesha & Bhagwan Swaminarayan artwork in ivory temple arches, Kuldevi & shloka)
- [ ] Section 04: Bride Introduction (Ivory bg, marigold corner toran, standing brass pillars, scalloped arch portrait frame, Palak's confirmed family lineage)
- [ ] Section 05: Groom Introduction (Deep maroon bg, hanging brass diya, standing brass pillars, matching scalloped arch portrait frame, Akash's confirmed family lineage)
- [ ] Section 06: Family Introduction (Ivory bg, dual mandala edges, 2-column Ramani & Ankolia families, elders, નિમંત્રક, મોસાળ પક્ષ, ભાણેજ પક્ષ, ટહુકો)
- [ ] Section 07: Wedding Date & Live Countdown (Red bg, ivory calendar card, live Asia/Kolkata countdown, Google Calendar + `.ics` download for Jan 28 & Jan 29)
- [ ] Section 08: Interactive Traditional Kankotri (Ivory bg, maroon stitched envelope, gold seal, 3D open + letter extraction with selectable HTML Gujarati Kankotri & close toggle)
- [ ] Section 09: Ceremony Timeline (Ivory bg, vertical gold timeline draw, 6 confirmed ceremonies across Jan 28 & 29 with hosts & timings, botanical corners)
- [ ] Section 10: Memories & Traditions Gallery (Sandstone bg, hanging Polaroids on gold strings with clips, fullscreen accessible lightbox with swipe & keyboard nav)
- [ ] Section 11: Cinematic Wedding Garden Experience (Separate desktop landscape & mobile portrait compositions, floating petals, gentle motion)
- [ ] Section 12: Wedding Venue & Directions (Ivory bg, Rangoli Farm Kathwada details, lazy-loaded map, Google Maps directions, share location)
- [ ] Section 13: Closing Invitation (Deep maroon bg, hanging diyas, custom Akash-Palak Gujarati monogram, WhatsApp & Web Share, Replay button)
- [ ] Global Controls: Right-edge section progress dots, Gujarati/English language switcher, floating music control, `prefers-reduced-motion` support
