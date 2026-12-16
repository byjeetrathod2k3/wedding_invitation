# wedding_invitation

Interactive Gujarati wedding invitation website for **Chi. Akash Ankolia & Chi. Palak Ramani** (**28–29 January 2027**, Rangoli Farm, Kathwada, Ahmedabad), built with React 19, TypeScript, Vite 8, Tailwind CSS v4, and GSAP 3.

## Website Chapters

1. **Opening Envelope (`Section01OpeningEnvelope`)**: Animated royal burgundy & gold envelope with satin ribbon untie, 3D flap unfold, velvet/silk curtain reveal, and headless wedding music trigger (`public/assets/audio/wedding-song.mp3`).
2. **Hero (`Section02Hero`)**: Seamless desktop/mobile mandap video backdrop (`SeamlessVideo`), volumetric lighting, hanging brass diyas, Gujarati display lockup (`આકાશ & પલક`), and scroll cue.
3. **Divine Blessings (`Section03DivineBlessings`)**: Bhagwan Swaminarayan and Lord Ganesha inside heritage `ShrineArchPlaque` frames.
4. **Bride & Groom Introductions (`Section04Bride`, `Section05Groom`)**: Complementary ivory and royal maroon chapters sharing the unified sandstone & floral architectural `RoyalWeddingPortraitFrame`.
5. **Family Introduction (`Section06Families`)**: Couple portrait header, symmetrical Ramani (`કન્યા પક્ષ`) & Ankolia (`વર પક્ષ`) ornate plaques, plus expandable *Nimantrak / Mosal / Lineage* details.
6. **Shubh Muhurat & Countdown (`Section07Countdown`)**: Custom `RoyalCalendarPlaque` (`૨૯` Jan 2027 / Vikram Samvat 2083, Posh Vad 8), live `Asia/Kolkata` countdown tiles, Google Calendar & `.ics` download actions.
7. **Kankotri Scroll & Ceremonies (`Section08Kankotri`)**: Scroll-and-click maroon envelope revealing the unrolling Sandesh scroll with traditional invitation copy and 6 confirmed ceremony photograph cards (`SandeshCeremonyCards`).
8. **Memories (`Section10Memories`)**: Polaroid grid with accessible keyboard/touch lightbox modal.
9. **Garden Interlude (`Section11GardenInterlude`)**: Responsive video backdrop and editorial verse.
10. **Wedding Venue (`Section12Venue`)**: `WeddingVenueSection` with directions, native Share, Copy Address feedback, interactive Google Maps embed, and full-screen map dialog.
11. **Closing Invitation (`Section13Closing`)**: Scalloped palace arch backdrop, lotus divider, `AP` monogram badge, date summary, calendar CTAs, and family attribution.

## Local Development & Build

```bash
npm install
npm run dev      # Start Vite dev server
npm run build    # TypeScript check + production static build into dist/
npm run preview  # Preview production dist/ bundle locally
```

## Cloudflare Pages Deployment

Pre-configured with `wrangler.toml`, `public/_headers`, and `public/_redirects`:

- **Framework preset**: `Vite`
- **Build command**: `npm run build`
- **Build output directory**: `dist`
