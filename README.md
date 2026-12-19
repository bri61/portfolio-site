# Portfolio site

A small static portfolio site that displays a PDF in two-page spreads, with clickable arrows and keyboard navigation. It uses PDF.js from jsDelivr; no build step is needed.

## Add your portfolio

1. Add your PDF to the repository root and name it `portfolio.pdf`.
2. Edit the title, introductory copy, and footer in `index.html` to personalize the page.
3. Push the changes to `main`. The GitHub Pages workflow will publish the site.

The viewer pairs PDF pages 1–2, 3–4, and so on. If your PDF has an odd number of pages, the last page appears on its own. The original PDF is also available to open or download.

## Publish with GitHub Pages

In the repository, open **Settings → Pages** and set the build and deployment source to **GitHub Actions**. The workflow in `.github/workflows/pages.yml` deploys each push to `main`. Once the first deployment finishes, the Pages settings show the published URL.

## Custom domain

This repository is configured for `briannaozuna.com` with a `CNAME` file. In **Settings → Pages**, enter `briannaozuna.com` as the custom domain. At your domain registrar, point the apex domain to GitHub Pages using the A records listed in GitHub's custom-domain instructions. DNS changes can take time to propagate; enable **Enforce HTTPS** after GitHub verifies the domain.
