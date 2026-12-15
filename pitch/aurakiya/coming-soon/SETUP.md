# AURAKIYA coming-soon page: go-live setup

Everything below is switched on from the `AURAKIYA_CONFIG` block in the script near the bottom of `index.html`. Anything left blank stays off.

## 1. Klaviyo (email list + welcome email)
1. Create the Klaviyo account and a list called **Founders' Club**.
2. Paste the **public API key / site ID** into `klaviyoPublicApiKey` and the list ID into `klaviyoListId`.
3. Signups then go straight to Klaviyo with these profile properties: `signup_source`, `signed_up_at`, `landing_page`, `referrer` and any `utm_*` / `fbclid` / `gclid` tags. Optional survey answers are saved as `survey_*` properties.
4. Create a flow: trigger **Added to list → Founders' Club**, send immediately, using `email/welcome.html` (subject and preheader are in the file header).
5. Until Klaviyo is connected, signups are emailed to admin@aurakiya.com via FormSubmit. **The first signup triggers a one-time FormSubmit activation email to admin@aurakiya.com: click the link in it, or signups won't be delivered.**

## 2. Tracking (fires only after a confirmed successful signup)
| Platform | Field | Event on signup |
|---|---|---|
| Meta Pixel | `metaPixelId` | `PageView` and `Lead` (with an `eventID` for de-duplication with the Conversions API later) |
| GA4 | `ga4MeasurementId` | `generate_lead` (mark it as a key event in GA4) |
| Google Ads | `AK.googleAds.id` + `leadLabel` | `conversion` |
| GTM / dataLayer | — | `founders_club_signup`, `survey_start`, `survey_complete`, `consent_granted` |

- Conversions fire once per email per session, so double-clicks and repeat submits don't inflate numbers.
- Consent: the cookie banner gates everything. Meta loads only after Accept; Google runs in consent mode v2 (cookieless until Accept). The Global Privacy Control signal is honoured.

## 3. Before launch
- [ ] Add verified social URLs to `AK.social` (links stay greyed out until then) (contact email is set to admin@aurakiya.com).
- [ ] Confirm the copper `[placeholders]` in `privacy/index.html` and have it legally reviewed.
- [ ] Replace placeholder textures in sections 03 and 04 with brief assets 04 and 05; swap the hero for asset 01/02 when final.
- [ ] Remove `<meta name="robots" content="noindex,nofollow">` when the page moves to AURAKIYA's own domain, and update the `og:image` URL.
- [ ] Test: signup on desktop + mobile, welcome email arrives, Meta Test Events shows `Lead`, GA4 DebugView shows `generate_lead`.
- [ ] Approve complimentary-gift eligibility and offer terms.

