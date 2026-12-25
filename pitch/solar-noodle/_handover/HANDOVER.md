# Solar Noodle pitch: handover

As of 25 December 2026. Prepared for Ayush Vyas, Beyond Branding.

## Where it stands

The website concept and proposal are live. Contacts and outreach notes are kept in the private handover, not here.

- Concept: https://thebeyondbranding.com/pitch/solar-noodle/
- Proposal: https://thebeyondbranding.com/pitch/solar-noodle/proposal.html
- Repo: ayushbeyond/thebeyondbranding, branch main, folder pitch/solar-noodle/

## The offer

| Option | Price | Notes |
|---|---|---|
| Opening page | £349 | One page, live in 7 days. No discount. |
| Full website | £1,200, down from £1,600 | 25% off if booked by 31 December 2026 |
| Monthly reels, Beyond Motion | Quoted later | Free storyboard and content plan with the full website |

- Payment is 50% by 31 December and 50% on approval, before launch.
- Work starts 5 January and is planned to be live by 20 January (8-12 working days).
- Domain, hosting and photography are billed at cost.
- After 31 December, update both pages. Only the days-left line changes by itself.

## The idea

- **Follow the noodle:** the underline beneath the headline becomes a noodle that runs behind each dish and joins the logo at the end.
- **Follow the sun:** cream while it is daytime in London, green after sunset. Add ?sky=day or ?sky=night to the concept link to force either one.
- **Interactions:** pull the dough ("BIÁNG!"), choose a dish by the kind of day, filter the menu, live opening status.

## Check with the client

- **Opening hours:** 12:00-21:00 Monday to Saturday, 12:00-20:30 Sunday. Read from the door sign in their reel.
- **Halal wording:** the page says "Fully halal. Every bowl." and "no need to ask", based on their Instagram bio. Confirm the wording and certification before launch.
- **"No meat" filter:** covers the two dishes named that way. It does not mean vegetarian. Ask for full dietary details.
- **Menu:** eight dishes from Instagram, with no prices. The full menu is probably longer.
- **Photos:** dishes come from their Instagram screenshots. The hero, dough, interior and shopfront images are AI concept visuals and must be replaced before a real launch. Both pages say so.
- **Logo:** traced from a screenshot. Ask for the original file.

## Not built yet

The Menu, Our noodles and Visit pages, the self-editing menu and hours, the QR menu and the Beyond Motion reel. The proposal offers these, but only the homepage exists.

## Editing the files

- **Concept:** edit source/tpl.html, then run `python3 build.py` in source/. It rebuilds ../index.html, the live page. Images are in source/web/.
- **Proposal:** edit ../proposal.html directly. Its screenshots are embedded, so they will not update when the concept changes.
- **Publish:** commit and push to main.
- **Offer text:** in proposal.html, search for "31 December", "1 January 2027", "2027-01-01" (the countdown), "£1,200" and "25%". In tpl.html, it is in the bar.js line at the bottom.
- **New Chinese characters:** the embedded Chinese font holds only the characters used now, so new ones fall back to the device's font.
- original-visuals/ has the five GPT images, before the text was removed.
