# DKC Event Staff — GitHub Pages website

This is a static, mobile-friendly website prepared for free hosting on GitHub Pages.

## Before publishing

Edit `index.html` and replace:

- `01234 567 890`
- `hello@dkceventstaff.co.uk`
- `recruitment@dkceventstaff.co.uk`
- `REPLACE_WITH_YOUR_FORM_ID`
- Any claims that are not yet true
- The placeholder privacy policy in `privacy.html`

The background photograph is loaded from Unsplash. You can replace it in `styles.css` with a photograph you own or are licensed to use.

## Activate the contact form

GitHub Pages cannot process forms by itself.

1. Create a free account at Formspree.
2. Create a form.
3. Copy the form ID from your Formspree endpoint.
4. In `index.html`, replace:

   `https://formspree.io/f/REPLACE_WITH_YOUR_FORM_ID`

   with your real Formspree endpoint.

## Publish with GitHub Pages

1. Create a GitHub account.
2. Create a new public repository named `dkc-event-staff`.
3. Upload every file and the `assets` folder from this package.
4. Open the repository's **Settings**.
5. Choose **Pages** in the left-hand menu.
6. Under **Build and deployment**, select **Deploy from a branch**.
7. Choose the `main` branch and `/ (root)`, then click **Save**.
8. GitHub will show the live website address after deployment.

Your free address will normally look like:

`https://YOUR-USERNAME.github.io/dkc-event-staff/`

## Add a custom domain later

1. Buy a domain such as `dkceventstaff.co.uk`.
2. In GitHub Pages settings, enter the domain under **Custom domain**.
3. Add the DNS records supplied by GitHub at your domain provider.
4. Enable **Enforce HTTPS** after the DNS records are active.

## File structure

- `index.html` — main website
- `styles.css` — design and mobile layout
- `script.js` — navigation and form checks
- `privacy.html` — starter privacy-policy page
- `404.html` — not-found page
- `assets/dkc-event-staff-logo.png` — logo
- `.nojekyll` — tells GitHub Pages to serve the files directly
