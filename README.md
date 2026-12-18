# Pilaris landing site

Static marketing site for [pilaris.pro](https://www.pilaris.pro). Plain HTML pages,
Tailwind CSS compiled locally, no frontend framework.

## Structure

- `index.html` – landing page
- `about/`, `contact/`, `privacy/`, `terms/`, `acceptable-use/` – public pages
- `guides/` – guides index and individual guides (`guides/<slug>/index.html`)
- `assets/` – images, compiled `site.css`, `consent.js`
- `sitemap.xml`, `robots.txt`, `ads.txt` – search and advertising files

## Local preview

```bash
python3 -m http.server 8899
# http://127.0.0.1:8899/
```

## Building CSS

The pages no longer load `cdn.tailwindcss.com`. `assets/site.css` is compiled from
`assets/tailwind.input.css` with `tailwind.config.js`, scanning every page:

```bash
npx tailwindcss@3.4.17 -c tailwind.config.js -i assets/tailwind.input.css -o assets/site.css --minify
```

Run this after adding or changing classes in any HTML file, then commit the updated
`assets/site.css`. Icons are inline SVGs from lucide – there is no icon CDN and no
runtime icon script.

## Deploy

Vercel deploys `www.pilaris.pro` from this repository (`main` branch). Push to
`origin main` and Vercel picks it up. `vercel.json` keeps trailing slashes and
redirects `/register` and `/login` to the console.

## Consent

Every public page loads Google Consent Mode v2 defaults (`ad_storage`,
`ad_user_data`, `ad_personalization`, `analytics_storage` denied) in an inline
script in `<head>`, before any other script. The first-party banner
(`#cookie-banner`, logic in `assets/consent.js`) stores the visitor's choice in
`localStorage` under `pilaris_consent_v1` and sends `gtag('consent', 'update', ...)`
when the visitor chooses. It can be reopened from the "Cookie settings" button in
the footer. No external consent script is used.

## AdSense activation

The site is prepared for AdSense but does **not** load any ad code yet. When the
account is approved:

1. Add the AdSense script in the single marked place in each page's `<head>`
   (right after the compiled stylesheet link, below the Consent Mode default),
   replacing `ca-pub-XXXXXXXXXXXXXXXX` with the real publisher ID:

   ```html
   <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossorigin="anonymous"></script>
   ```

   Do not add it anywhere else – one load per page is enough.
2. Put the real publisher ID in `ads.txt`:
   `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`
3. In AdSense, open **Privacy & messaging** and enable Google's certified CMP for
   EEA/UK/Swiss visitors. The site's own banner handles the rest of the world and
   keeps Consent Mode signals denied until the visitor accepts.
4. Keep the Privacy Policy Section 10 in sync with what is actually deployed (it
   currently states that advertising is not active yet).

Owner-only steps: payment/payee/tax information in AdSense, the real publisher ID,
the verification snippet, and the CMP toggle after approval.

## Ad placement plan (documented, not implemented)

- Ads only on the public landing page and public guide pages.
- **Never** inside `console.pilaris.pro`, and never on wallet, reward, offerwall or
  claimer pages.
- Maximum 2 ad units per page.
- Never above the fold on mobile in a way that pushes content down.
- No ad unit next to an "earn PLR" button or any reward action.
- No copy anywhere that asks visitors to click ads to support Pilaris – earning
  PLR must never be tied to viewing ads on our own pages.

These rules match the Privacy Policy and the Acceptable Use Policy's advertising
abuse clause.
