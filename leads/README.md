# Leads + analytics for halapenohomes.com (all free)

The site is static (GitHub Pages), so there is no server. Four free services do the work; each one switches on the moment its ID is pasted into the `CONFIG` block at the bottom of `src/template.html` (then `python3 src/build.py`, commit, push).

```js
const CONFIG = {
  whatsapp: "919825518567",
  instagram: "halapenohomes",
  email:    "hello@halapenohomes.com",
  leads:    "",   // ← Google Apps Script web-app URL (step 1)
  ga4:      "",   // ← Google Analytics 4 Measurement ID, "G-XXXXXXXXXX" (step 2)
  clarity:  "",   // ← Microsoft Clarity project ID (step 3)
  cloudflare: "", // ← Cloudflare Web Analytics token (step 4)
  ...
};
```

While an ID is empty that service is simply off — nothing loads, nothing breaks.

## 1. Leads → a Google Sheet + email alert (5 minutes)

1. Go to https://sheets.new and name the sheet **Halapeno Homes — Leads**.
2. **Extensions → Apps Script.** Delete the sample code, paste in the whole of `leads/Code.gs`, and save (⌘S).
   Optional: set `NOTIFY_EMAIL = "you@…"` at the top if alerts should go somewhere other than the sheet owner's Gmail.
3. In the toolbar pick the function **setup** and press **▶ Run**. Google asks you to authorise once (Advanced → Go to project → Allow). This creates the **Leads** and **Clicks** tabs with headers and a Status dropdown (New · Contacted · Viewing booked · Viewed · Signed · Not now).
4. **Deploy → New deployment → ⚙ Web app.** Description "leads", *Execute as: Me*, *Who has access: Anyone* → Deploy. Copy the **Web app URL** (`https://script.google.com/macros/s/…/exec`).
5. Paste it into `CONFIG.leads`, rebuild, push. Test by submitting the Book-a-viewing form on the live site: a row appears in **Leads** and an email arrives within a few seconds.

What gets recorded: time, name, phone, preferred viewing (in person / video call / send the video), page, referrer, UTM tags, phone-or-desktop. Button clicks (WhatsApp us, List your flat, Instagram, Email, video play) go to the **Clicks** tab so you can see interest even from people who never fill the form. The form keeps opening WhatsApp with the details pre-filled, so the conversation still starts instantly.

Editing the script later: change it, then **Deploy → Manage deployments → ✎ → Version: New** → Deploy (the URL stays the same).

Email quota on a free Gmail is 100 alerts/day — far more than needed.

## 2. Google Analytics 4 (3 minutes)

1. https://analytics.google.com → Admin → **Create property** → name "Halapeno Homes", time zone India, currency INR.
2. Platform **Web**, URL `https://halapenohomes.com`, stream name "Website".
3. Copy the **Measurement ID** (`G-…`) into `CONFIG.ga4`, rebuild, push.

The site sends these events automatically: `whatsapp_click` (with the button's label), `community_click`, `visit_request` (with how), `video_play`, `instagram_click`, `email_click` — and, for reading engagement, `section_view` (section, after_seconds since the page opened), `section_time` (section, seconds it stayed on screen) and `page_exit` (the section on screen when the visitor left, total_seconds).

**To see time per section and where people drop off** (one-time setup, GA4 → Admin → Custom definitions): add a custom dimension `section` (event-scoped, event parameter `section`) and custom metrics `seconds` and `total_seconds`. After 24 h, Explore → Free form: rows = `section`, values = event count for `section_view` (how many reach each section) and average `seconds` for `section_time` (how long they stay); `page_exit` by `section` shows where visitors disengage. Sections, top to bottom: portal (hero) · fold (opening line) · homes (deck) · gallery · missed (what's included + form) · close. In GA4 → Admin → Events, toggle `visit_request` and `whatsapp_click` as **key events** to see conversions on the dashboard. Realtime shows visitors within a minute of going live.

## 3. Microsoft Clarity — heatmaps and session recordings (2 minutes)

1. https://clarity.microsoft.com → **Add new project** → name "Halapeno Homes", site `halapenohomes.com`.
2. Setup → **Install tracking code manually** → copy only the project ID (the short string in `clarity.ms/tag/XXXXXXXXXX`).
3. Paste it into `CONFIG.clarity`, rebuild, push.

Clarity shows scroll depth on the hero, which deck cards people stop on, rage-clicks, and full recordings of visits. The same custom events (`visit_request` etc.) appear there as filters.

## 4. Cloudflare Web Analytics — cookie-free, you already have the account (2 minutes)

1. https://dash.cloudflare.com → left menu **Analytics & Logs → Web Analytics** → **Add a site** → hostname `halapenohomes.com`.
2. Cloudflare shows a JS snippet; copy only the **token** (the 32-character string after `"token":`).
3. Paste it into `CONFIG.cloudflare`, rebuild, push.

This one sets no cookies, so it needs no consent banner, and it's the quickest glance at page views, countries, referrers and Core Web Vitals. (If you ever switch the DNS records to Proxied/orange-cloud, Cloudflare can also inject it automatically and you can leave the token empty — but the snippet works either way.)

## Privacy note

GA4 and Clarity set cookies. The form text already says "We use your details only to arrange it." If the site ever targets EU visitors, add a cookie banner; for India as it stands, a short privacy line in the footer is enough — ask and it can be added.
