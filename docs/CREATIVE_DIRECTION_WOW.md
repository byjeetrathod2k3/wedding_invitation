# PROJECT WOW — Creative Direction, Skill-Selection Matrix & Architecture

## 1. Independent Diagnosis of the Initial Site (Before Transformation)

Inspecting the initial v1 implementation as a creative director, cinematographer, and motion architect revealed 5 high-impact gaps:
1. **Static Hero vs Living Cinema**: The hero used a static backdrop image behind a spinning wireframe mandala rather than leveraging the genuine Akash & Palak 4K wedding film and Thinking Gods video-driven hero compositing.
2. **Missing Genuine Couple Photography**: `akash-palak-image.jpg` (a real photograph of Akash & Palak) was available in the studio references folder, yet only illustrated placeholders were displayed.
3. **Uniform Section Cadence**: Sections alternated cleanly between ivory and maroon, but lacked environmental gradient bridges, scene-specific lighting shifts (morning sunlight -> temple glow -> embossed gold reading lamp -> twilight lanterns -> candlelit evening), and tactile physicality.
4. **Repetitive Fade-Up Motion**: Nearly every section relied on the same `y: 28 -> 0` entrance without signature choreography (live `<canvas>` frame crops, SVG ornamental stroke drawing, pointer-reactive foil sheen, 3D tilt depth).
5. **No Hardware/Network Performance Tiers**: Particle counts, video playback, and pointer lighting were not adapted across Cinematic, Balanced, and Lightweight modes.

## 2. Skill-Selection Matrix

| Skill Applied | Key Capability Extracted | Target Website Sections | Expected & Observed Contribution |
|---|---|---|---|
| `cinematic-ui-ux` | 3-tier hardware/motion degradation, video-driven reveals, `ref`-based non-React-state motion, GSAP cleanup | Global `usePerformanceTier`, Section 02 Hero, Section 11 Garden | Smooth 60fps video + canvas compositing with instant Tier 3 reduced-motion fallback |
| `high-end-visual-design` | Double-Bezel nested card materiality, macro-whitespace rhythm, editorial split layouts, button-in-button trailing icons | Sections 02, 04, 05, 06, 08, 10, 12 | Eliminated flat cards; concentric radii & physical stationery depth |
| `scroll-experience` | Scroll-driven parallax depth, environmental gradient bridges, non-hijacking ScrollTrigger choreography | Hero -> Blessings bridge, Section 09 Timeline, Section 11 Garden | Continuous travel through a living palace wedding environment |
| `animation-performance` | Compositor-only `transform`/`opacity` rules, `ref.current.style` pointer lighting, zero `transition: all` | `SpotlightFoil` / `TiltCard`, Floating particles, Envelope 3D flap | Zero layout thrashing and zero React re-renders during mouse movement |
| `design-spells` | Subtle specular gold foil sweep across Kankotri & wax seal, live `<canvas>` video detail crops, replay controls | Section 01 Envelope, Section 02 Canvas Crops, Section 08 Kankotri | Tactile, memorable "stop-scrolling" micro-moments |
| `ui-ux-pro-max` & `ui-visual-validator` | WCAG AA contrast scrims, `>= 44x44px` touch targets, multi-viewport visual proof | All 13 sections (`320px–3840px`) | Verified contrast, glyph legibility, and zero visual overlaps |

## 3. Reference Engineering Applied (`thinkingods.com/demos/peacock-hero/`)

Studied `peacock_hero_ref.html` directly and adapted four core techniques into our Gujarati royal wedding aesthetic:
1. **Subject-Behind-Text & Monumental Watermark Layering**: Large translucent Gujarati watermark (`શુભ વિવાહ`) layered with `mix-blend-mode` + vertical mask fade so the parting silk curtains and mandap courtyard interact naturally with typography.
2. **Choreographed Film-Synced Reveal + Replay**: Video plays cleanly on Hero entrance with `poster` fallback; UI elements and live `<canvas>` frame-crop thumbnails resolve once the silk curtains begin parting, with a subtle `Replay Film` pill.
3. **Live `<canvas>` Frame-Crop Detail Cards**: Asymmetric right-side preview cards sample crisp square detail crops directly from the playing wedding film (`01 · પવિત્ર મંડપ`, `02 · પુષ્પ પથ`).
4. **Environmental Gradient Continuity**: Multi-layer radial/linear scrims dissolve the Hero cleanly into the warm ivory Sanctuary below without hard horizontal seam cuts.

## 4. Creative Vision: *"Living Gujarati Wedding Film & Embossed Royal Kankotri"*

- **Act I — Sealed Velvet Chamber (Section 01)**: Candlelight vignette, paper-fiber ivory envelope, pointer-reactive gold foil specular sheen on the scalloped royal red wax seal (`શુભ વિવાહ`), 3D flap opening into the Hero film.
- **Act II — Dawn Courtyard Arrival (Section 02)**: Asymmetric editorial Hero over real palace silk-curtain & mandap footage (`hero-palace-desktop/mobile.mp4`), monumental watermark, live canvas crops, and warm golden-hour volumetric sun-rays.
- **Act III — Temple Sanctuary & Couple (Sections 03–06)**: Calm temple lamp halos around Bhagwan Swaminarayan, Lord Ganesha (`still-ganesha-diya` + devotional art), Palak & Akash double-bezel palace arch portraits, and a genuine couple medallion (`couple-akash-palak`) bridging the Ramani & Ankolia families.
- **Act IV — Embossed Kankotri & Living Ceremonies (Sections 07–09)**: Royal maroon calendar & countdown, gold-stitched Kankotri with self-drawing SVG borders and embossed foil shimmer, and a scroll-drawn ceremony timeline featuring photorealistic stills from the couple's film.
- **Act V — Twilight Banyan Sanctuary, Memories & Candlelit Farewell (Sections 10–13)**: Genuine couple Polaroid centerpiece + real film keepsakes on golden strings, living Banyan lantern courtyard video interlude (`garden-sanctuary-desktop/mobile.mp4`), Rangoli Farm destination card, and candlelit closing monogram with real wedding soundtrack (`wedding-theme.mp3`).
