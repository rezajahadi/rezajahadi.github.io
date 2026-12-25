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

### Browser editor (Pages CMS)

[Open the website in Pages CMS](https://app.pagescms.org/github/rezajahadi/rezajahadi.github.io). The editor reads [`.pages.yml`](.pages.yml) and saves articles as Markdown in `src/content/blog/`. The existing Astro build and GitHub Pages hosting publish those files. No separate website server or CMS installation is needed.

#### One-time setup

1. Review the integration changes, then commit and push them to the existing `feature/new-look` branch. This branch runs validation without deploying the website.
2. Sign in to [Pages CMS](https://app.pagescms.org/) with the GitHub account that has write access to `rezajahadi/rezajahadi.github.io`.
3. Install the Pages CMS GitHub App on the account that owns the repository. Choose **Only select repositories**, then select `rezajahadi.github.io`. Review the permission prompt. The documented app permissions are repository **Contents: read/write**, **Metadata: read**, **Actions: read/write** for optional workflow controls, and account **Email addresses: read** for sign-in. Repository creation or Administration write is needed only when creating repositories from templates. This integration uses the existing repository and its existing workflow, so it needs no custom app, personal access token, or OAuth credentials in the repository. The installed permissions remain subject to the actual GitHub authorization screen. [GitHub connection guide](https://pagescms.org/docs/guides/connect-github/) · [Pages CMS app permissions](https://pagescms.org/docs/self-hosting/github-app/)
4. Open the repository in Pages CMS and select `feature/new-look` in the branch menu. Open **Configuration** and verify that it recognizes `.pages.yml` without errors. The **Articles** collection should show the existing draft with the correct title, slug, date, tags, and body. Check the **Draft** switch is on. Create a temporary draft using **New article** on this branch if you want to test saving, code blocks, and image uploads. Use a unique slug, keep Draft on, review the resulting GitHub commit, and delete the temporary entry and any test upload before the authorized cutover. [Quick start](https://pagescms.org/docs/quick-start/) · [Astro guide](https://pagescms.org/docs/integrations/astro/)
5. When the redesigned site and CMS integration are approved for production, follow the [GitHub Pages](#github-pages) section below. Once the changes are on `main` and GitHub Pages is set to **GitHub Actions**, select `main` in Pages CMS for routine editing. Verify that branch rules permit your authenticated CMS saves. If required reviews or deployment approvals are configured, GitHub will enforce them.

#### Create and publish an article

1. Open **Articles → New article** in Pages CMS on the configured publishing branch, `main`.
2. Fill in Title, Description, URL slug (for example `profiling-a-cuda-kernel`), Publication date, optional Updated date, Tags, and Content type (Article, Tutorial, or Note). The URL is `/blog/<slug>/`. Choose a unique lowercase slug with hyphens and keep it stable after publication. Changing the slug changes the URL, even if the Markdown filename stays the same.
3. Leave **Draft** on. Compose the body in **Editor** mode or switch to **Source** for Markdown. Use Heading 2 for article sections and a code block with the appropriate language for technical examples. Use the image insertion tool to upload or select images and supply descriptive alternative text. Uploads are stored in `public/images/blog/` and referenced as `/images/blog/<filename>`. For captions, complex HTML and exact code formatting, use Source and review the saved markup. [Rich text editor guide](https://pagescms.org/docs/configuration/fields/rich-text/)
4. Choose **Create entry** or **Save** to retain the draft. Each CMS save commits to the selected GitHub branch. A save to `main` runs the production workflow, but a saved draft is excluded from article routes, the homepage, Writing, RSS and the sitemap. Use **New article** for new drafts. Duplicating a published entry may copy its published status, so set Draft on and choose a new slug before saving a duplicate.
5. When ready to publish, set the intended publication date, turn **Draft** off, and save. This is the publication decision. The date is metadata and does not schedule publication. GitHub Actions runs the existing checks and build, deploys `dist/`, and automatically adds the article to the homepage, Writing archive, RSS and sitemap. Check the [Actions runs](https://github.com/rezajahadi/rezajahadi.github.io/actions) for a successful deployment and open the article URL.
6. To revise a published article, open it, edit the body, set Updated date to the revision date if appropriate, and save. The changes go live after the next successful deployment. To unpublish, turn Draft back on and save. Existing links to that article will stop resolving after deployment.

New articles default to Draft on in both Pages CMS and Astro. The existing advisor-workflow article is still a draft. Unsaved edits live in your browser and saved drafts live in the repository. Because the repository is public, committed draft Markdown and uploaded images are publicly accessible through GitHub, and files under `public/` are copied by Astro even when the article is a draft. Treat those assets as public. [How Pages CMS works](https://pagescms.org/docs/how-it-works/)

Account authorization, the live Pages CMS editor, direct commits to the configured publishing branch and the first production deploy must be verified by the repository owner. The integration itself does not require a change to the deployment workflow.

### Local Markdown workflow

You can also create a descriptively named Markdown file in `src/content/blog/`. For example, `profiling-a-cuda-kernel.md` becomes `/blog/profiling-a-cuda-kernel/` when the slug is omitted or matches the filename.

```yaml
---
title: "Profiling a CUDA kernel"
description: "What kernel timelines can tell us about GPU utilization."
urlSlug: profiling-a-cuda-kernel
pubDate: 2026-12-22
tags: [CUDA, Performance]
contentType: tutorial
draft: true
---
```

Supply a title, description, and publication date. Tags and `updatedDate` are optional. If `urlSlug` is absent, Astro uses the filename as before. If you open a legacy article in Pages CMS with an empty URL slug, enter its existing URL segment before saving. If `contentType` is absent, it defaults to `article`. The other accepted types are `tutorial` and `note`. Articles default to drafts, duplicate article URLs fail the build, unknown frontmatter fields fail validation, and an updated date must be on or after the publication date. Start headings at `##`, use fenced code blocks with a language, and use `<figure>` and `<figcaption>` when an image needs a caption. Supply alternative text. Add article-specific images alongside the Markdown when possible so draft images stay with their source. Everything in `public/` is copied to the production output.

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
