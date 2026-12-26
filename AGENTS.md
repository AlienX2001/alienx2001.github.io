# Repository Guidelines

## Project Structure

Astro builds a static research website for GitHub Pages.

- `src/pages/index.astro` and `src/pages/resume/index.astro` serve the homepage and printable résumé.
- `src/data/` holds approved content in `profile.ts`, `publications.ts`, and `resume.ts`. Reuse these records across pages and the PDF.
- `src/components/` holds reusable Astro components. Keep plain CSS in `src/styles/`.
- `public/` holds deployable assets, including `Arpit-Nandi-Resume.pdf`. Deploy only the generated `dist/` directory.

## Build and Development

Use Node.js 24 and the pnpm version pinned in `package.json`.

- `pnpm install --frozen-lockfile` installs dependencies from the lockfile.
- `pnpm dev` starts the local development server.
- `pnpm build` generates the static site.
- `pnpm preview` serves the latest production build locally.
- `pnpm resume` rebuilds the site and refreshes the PDF and social preview.

## Coding Style and Naming

Use two-space indentation, PascalCase component names such as `Publication.astro`, and stable kebab-case anchor IDs such as `open-harmony`. Keep JavaScript minimal. Navigation, selectable BibTeX, and downloads must work without it. No formatter or linter is configured.

## Testing Guidelines

Run `pnpm test` after a build. Extend the Playwright and axe checks in `scripts/test.mjs` when adding interactions. No coverage threshold is configured. Preview the production build at phone, tablet, and desktop widths. Check keyboard focus, section links, long author lists, citation copying, and résumé downloads. Verify PDF page breaks, selectable text, and links.

## Commits and Pull Requests

No Git history is available to establish a convention. Use short, imperative subjects such as `Fix publication links under the Pages base path`. Describe the change, link relevant issues, and list checks performed. Include desktop and mobile screenshots for visual changes.

## Privacy and Publication

Before staging, ignore the brief, original DOCX, temporary exports, secrets, and private notes. Preserve the DOCX locally. Check staged files, build output, PDF metadata, and embedded links for private email addresses and phone numbers. Obtain owner approval for the destination before the first public push.
