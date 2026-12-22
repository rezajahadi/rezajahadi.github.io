# Reza Jahadi’s website

A static Astro site for engineering projects, research, and technical writing, hosted at [rezajahadi.github.io](https://rezajahadi.github.io/).

## Local development

From the repository root, run:

```sh
./start.sh
```

The script uses Node.js 24 and npm, selects the installed NVM version if needed, and installs dependencies on the first run or when the dependency files change. Astro opens the site in your browser and prints the local address in the terminal. Press **Ctrl+C** to stop the server.

Run the same validation as CI and preview the production output locally:

```sh
npm run check
npm run build
npm run preview
```

Astro writes the production website to `dist/`. The local production preview serves that built output.

## Writing

Create a descriptively named Markdown file in `src/content/blog/`. For example, `profiling-a-cuda-kernel.md` becomes `/blog/profiling-a-cuda-kernel/`. Keep the filename stable after publication.

```yaml
---
title: "Profiling a CUDA kernel"
description: "What kernel timelines can tell us about GPU utilization."
pubDate: 2026-12-22
tags: [CUDA, Performance]
draft: true
---
```

Supply a title, description, and publication date. Tags and `updatedDate` are optional. Articles default to drafts, and unknown frontmatter fields fail validation. Start headings at `##`, use fenced code blocks with a language, and use `<figure>` and `<figcaption>` when an image needs a caption. Supply alternative text. Add article-specific images alongside the Markdown when possible so draft images stay with their source. Everything in `public/` is copied to the production output.

Run `npm run dev` and open **Writing → Local drafts** or visit `/blog/codex-advisor-workflow/` directly for the initial draft. Draft entries are excluded from the production homepage, archive, routes, sitemap, and RSS. A draft committed to the public GitHub repository is visible in the source even when Pages excludes it.

After approval, set the publication date and change `draft` to `false`. Verify the article with `npm run build` and `npm run preview`. The homepage, archive, feed, and sitemap discover the entry automatically. Publish through the authorized Pages deployment.

## Site content and styling

- Routes live in `src/pages/`. Shared page structure and article rendering live in `src/layouts/` and `src/components/`.
- Update projects in `src/content/projects/`. Each file supplies its own overview, details, and repository link. Set `featured: true` to include a project on the homepage and use `order` to control display order.
- Update publications in `src/data/publications.ts` and the shared profile details in `src/data/profile.ts`.
- `src/styles/global.css` contains typography, spacing, and both theme palettes. `BaseLayout.astro` restores a saved preference before first paint. `Header.astro` contains the toggle.
- `public/` contains the favicon, robots file, and assets. Original asset names remain available at the root for existing links.

## GitHub Pages

The Actions workflow runs checks and a static build on branch pushes and pull requests into `main`. Only a push to `main` uploads a Pages artifact and runs the deployment job. The job targets the `github-pages` environment and publishes the contents of `dist/`.

For the authorized cutover, open the repository on GitHub, then **Settings → Pages → Build and deployment → Source**. If Pages is set to deploy from a branch, select **GitHub Actions** before the authorized merge to `main`. Branch-based publishing uses repository files directly, and the redesign removes the root `index.html`. Once the source is set, the next push to `main` runs the workflow. Check the **Actions** run and the Pages deployment URL after it completes.

Feature branches only run validation. No settings change is needed to build or preview locally.
