# Founder-led brand kit

Personal brand assets for Ayush, Founder of Beyond Branding. Made 1 Dec 2026, when the brand moved from a faceless-agency look to a founder-led one.

This folder starts with `_`, so GitHub Pages (Jekyll) does not publish it on thebeyondbranding.com. It is still visible on GitHub, because the repo is public.

## Folders

| Folder | What's inside |
|---|---|
| `final/` | Ready-to-upload exports (lossless PNG) |
| `raw/photos/` | Ayush's original portrait and collage images, untouched |
| `raw/references/` | Moodboard references (other people's work, for inspiration only, not for reuse) |
| `source/` | Editable HTML for both LinkedIn covers |

## Final assets

| File | Size | Use |
|---|---|---|
| `01-linkedin-cover-light.png` | 4752×1188 | **Chosen LinkedIn cover.** Paper and grid look, "FOUNDER-LED.", tagline, thebeyondbranding.com top-left |
| `02-linkedin-cover-dark.png` | 4752×1188 | Alternative cover: "Fast ideas. Premium design." with portrait 15 |
| `03-dp-monochrome.png` | 1000×1000 | **DP to pair with the light cover** (avoids showing the same collage twice) |
| `04-dp-collage-red.png` | 1180×1180 | DP option (photo 12). Pair with the dark cover |
| `05-dp-collage-red-alt.png` | 1100×1100 | DP option (photo 13) |
| `06-website-newspaper-section.png` | 1086×1448 | Website section image. "916 minds" replaced with "Beyond Branding" |
| `07-preview-light-cover-with-dp.png` | 1584×560 | Preview of the light cover with the DP in place |
| `08-whatsapp-cover.png` | 2422×1362 | WhatsApp Business cover (16:9 upload). Text sits in crop-safe zones: left column and centre-top, clear of the centred DP; the app trims about 10% off the top and bottom |
| `10-linkedin-cover-light-logos.png` | 4752×1188 | Light LinkedIn cover with one quiet row of client logos (Radisson, Marriott, Dubai Media Office, wazirx, ESPERTI): one headline, three text levels, one alignment line |
| `11-linkedin-cover-global.png` | 4752×1188 | **Current pick.** Headline "Fast ideas. Premium design." as the expertise, founder-led + global regions as the label, non-hospitality logo strip at 38% opacity (Dubai Media Office, ESPERTI, Soul AV, aiolec, wazirx) |
| `12-dp-red-pop.png` | 1080×1080 | **Recommended DP.** Red portrait (photo 10) cut out, high-contrast black & white with a cream sticker outline on brand red and halftone dots. Stands out at small sizes |
| `13-dp-paper-red.png` | 1080×1080 | DP alternative: same cutout on paper beige with a red block |
| `09-preview-whatsapp.png` | 1211×800 | Phone preview of the WhatsApp cover with the DP in place |

Recommended LinkedIn setup: cover `11` (global) + DP `12` (red pop). Profile copy is in `COPY.md`.

## Brand system

- **Tagline:** Fast ideas. Premium design. On time, every time.
- **Founder line:** Every project designed by me, start to finish.
- **Colours:** red `#D91C2B`, ink `#0B0B0C`, paper `#ECE6DB`, muted `#A1A1A6`
- **Type:** Anton (condensed display), Inter / Inter Display (sans), Crimson Text italic (editorial accent), DejaVu Sans Mono (labels)
- **Texture:** fine film grain over everything, plus a 66px grid on paper backgrounds
- **Voice:** first person ("I", "me"), not "we" or "our team"

## Rules for using the face

- Clean, realistic shots (`09`, `13`, `12`) can be used as they are.
- Smoother AI-looking shots (`15`) only go out with grain, contrast and type over them, never bare.
- Hide weaker frames behind halftone, torn paper and type (as in `11`, `12`, `14`), never as a plain headshot.
- On LinkedIn, keep text away from the bottom-left of the cover, where the DP sits.

## Photo map

| Raw photo | Planned use |
|---|---|
| `09-monochrome-portrait.png` | DP and the website "Meet the founder" photo (replaces `assets/founder-ayush.jpg`, whose garbled AI book spines look fake) |
| `10-red-portrait.png` | Cover image for LinkedIn posts or Instagram reels |
| `11-halftone-collage.png` | First slide of a carousel, background for quote posts |
| `12-collage-square.png` | DP, and the photo in the light cover |
| `13-collage-portrait.png` | DP option, Instagram profile |
| `14-multi-photo-collage.png` | Pinned "Meet the founder" post on Instagram, LinkedIn Featured |
| `15-upscaled-portrait.png` | Photo in the dark cover (with grain), only with effects |
| `16-newspaper-original.png` | Original before the fix. Use `final/06` instead. The cap still has another brand's white arrow logo; remove it or replace it with the Beyond mark |

## References

`raw/references/ref-01` to `ref-08` are the moodboard images Ayush liked (Niko Kane editorial portfolio, BY.SHIVAA red editorial, Pinterest red/orange campaign grids, the "Creative Director" poster, Folioblox, John Chris split-name hero). `ref-17` and `ref-18` are extra references (Brazilian editorial posters with oversized type behind the subject).

## Re-rendering the covers

Edit `source/cover-light.html` or `source/cover-dark.html`, then screenshot at a 1584×396 viewport with device scale 3:

```python
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1584, "height": 396}, device_scale_factor=3)
    pg.goto("file:///ABSOLUTE/PATH/_brand/founder/source/cover-light.html")
    pg.wait_for_timeout(600)
    pg.screenshot(path="cover-light.png")
```

The fonts above need to be installed locally.
