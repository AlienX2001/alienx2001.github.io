# Arpit Nandi’s research website

Static Astro site with a homepage, printable résumé and downloadable PDF. All fonts are served locally.

## Run locally

Use Node.js 24 and pnpm 11.25.0. Install with `pnpm install --frozen-lockfile`. Run `pnpm dev` for live editing, or preview the production output with these commands.

```sh
pnpm build
pnpm preview
```

Open the local URL printed by Astro. To test an alternative deployment path in PowerShell, set `$env:SITE_URL = 'https://example.github.io/research/'` before building and previewing.

## Edit the site

- **Bio and links** live in `src/data/profile.ts`. Update roles, education, skills, teaching, and honors in `src/data/resume.ts`. The first role appears under the name on the homepage.
- **Papers** live in `src/data/publications.ts`. Add a record with a unique permanent ID. Keep authors in publisher order. Use `publishedYear` when proceedings appear later. BibTeX is generated from these records.
- **Portrait** is optional. Run `pnpm portrait "path/to/photo.jpg"` with an approved photo, then rebuild. Check the crop on mobile and desktop. Only the optimized still belongs in `public/`.
- **Résumé** uses `src/pages/resume/index.astro` and `src/styles/resume.css`. Run `pnpm resume` after changes and review both pages of `public/Arpit-Nandi-Resume.pdf`. Include the updated PDF and `public/preview.png` with the content changes. The build needs no private source documents.

## Checks

Every build checks the output for unexpected files, debugging code, source maps, development URLs and missing assets. When adding a new public asset, review the allowed paths in `scripts/check-production.mjs`. The Pages workflow also runs the browser checks before uploading the build.

PDF generation and tests use Microsoft Edge on Windows when installed. Otherwise install a browser with `pnpm exec playwright install chromium`. Run `pnpm test` after building. Set `SCREENSHOTS=1` to save views in `tmp/`. Review the staged files, PDF links, metadata, and build output for private information.

## GitHub Pages

After the owner approves the repository and preview, choose **Settings → Pages → Build and deployment → GitHub Actions**. The [workflow](.github/workflows/deploy.yml) builds on default-branch pushes, uses the Pages URL for canonical links and asset paths, and deploys only `dist/`. Check the deployment URL, paper links and résumé download after each release.

See the [Astro deployment guide](https://docs.astro.build/en/guides/deploy/github/) and [GitHub Pages workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
