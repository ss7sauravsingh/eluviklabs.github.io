# Eluvik Labs website

Lightweight static studio portfolio for **Eluvik Labs**, built with semantic HTML, CSS and minimal vanilla JavaScript. It is designed for the public GitHub Pages repository `ss7sauravsingh/eluviklabs.github.io` and the URL <https://eluviklabs.live/>.

## Included

- PDF Ninjaa and Block IQ Pro project cards, founder profile and contact details
- Dark and light themes saved in browser storage when available
- One contact and support section at `/#contact` for all products. The legacy `/support/` URL redirects there.
- Responsive mobile, tablet and desktop layouts
- Eluvik Labs hexagonal E logo, SVG favicon and social artwork
- Shared mobile app and game privacy policy at `/privacy/`
- `/privacy.html` compatibility redirect
- Custom 404 page, Open Graph metadata, sitemap and robots.txt
- No trackers, cookies, analytics scripts, frameworks or package dependencies

## Adding another project

Add an entry in [assets/js/projects.js](assets/js/projects.js) and put its square icon in `assets/images/projects/`. Each project needs a unique ID, name, type, icon filename, short description, URL and action label. Keep the URL empty for “Launching soon”. Only use an HTTPS store or product link once the listing is public.

Update the HTML fallback inside `#projects` in [index.html](index.html). The site requires no build step.

## Preview locally

From the repository root:

```sh
python3 -m http.server 8080
```

Open <http://localhost:8080/>. Check the mobile menu, theme switch, privacy contents links, support links and [404 page](404.html). The local server uses its own error page for unknown paths. GitHub Pages serves `404.html` at the requested URL, so that page uses root-relative asset and navigation paths.

## Publish with GitHub Pages

1. Create or open the public repository `ss7sauravsingh/eluviklabs.github.io`.
2. Commit these files to the `main` branch and push them to GitHub.
3. Open **Repository Settings → Pages**.
4. Under **Build and deployment**, select **GitHub Actions**.
5. Run the included **Deploy GitHub Pages** workflow, or push to `main`.
6. Verify the site at <https://eluviklabs.live/> and the policy at <https://eluviklabs.live/privacy/>.

The deployment workflow is stored in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). The `.nojekyll` file prevents Jekyll processing.

## Before enabling live AdMob

Version 2 reminder: add a valid `app-ads.txt` file at the repository root after the real AdMob publisher ID is available. It must be publicly reachable at:

<https://eluviklabs.live/app-ads.txt>

Do not publish a placeholder publisher ID. Confirm that the file content matches the authorized-seller entry shown in the AdMob account.

## Privacy maintenance

Use `https://eluviklabs.live/privacy/` for mobile apps and games covered by the policy. The policy excludes websites and browser tools.

Before releasing an app, verify its actual permissions, data flows, SDKs, recipients, retention periods, safeguards, consent and deletion controls. Confirm the commitments around wellness information, children, advertising and AI. Keep the shared URL and make differences between apps clear on the same page. Match disclosures to the in-app notices and store privacy forms. Set the effective date after review.
