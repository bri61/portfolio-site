# Portfolio site

A small static portfolio site that displays a PDF in two-page spreads, with clickable arrows and keyboard navigation. It uses PDF.js from jsDelivr; no build step is needed.

## Add your portfolio

1. Add your PDF to the repository root and name it `portfolio.pdf`.
2. Edit the title, introductory copy, and footer in `index.html` to personalize the page.
3. Push the changes to `main`. The GitHub Pages workflow will publish the site.

The viewer pairs PDF pages 1–2, 3–4, and so on. If your PDF has an odd number of pages, the last page appears on its own. The original PDF is also available to open or download.

## Publish with GitHub Pages

In the repository, open **Settings → Pages** and set the build and deployment source to **GitHub Actions**. The workflow in `.github/workflows/pages.yml` deploys each push to `main`. Once the first deployment finishes, the Pages settings show the published URL.

## Use a custom domain

In **Settings → Pages**, enter your custom domain and follow GitHub's DNS instructions for your domain registrar. Add the DNS records GitHub requests before enabling **Enforce HTTPS**. The domain is intentionally not set in this repository yet; add a `CNAME` file containing the exact domain after you choose it.
