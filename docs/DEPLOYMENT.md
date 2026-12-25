# Deployment

Atlas is a static single-page app. It is built with Vite and hosted on GitHub Pages from the `main` branch using GitHub Actions. Deep links work because the app uses hash routing (`#/learn/...`) and `base: './'` in `vite.config.ts`, so the same build works at a project sub-path or a custom domain.

## Live site

- URL: https://flareon0703.github.io/project-atlas/
- Repository: https://github.com/Flareon0703/project-atlas
- Workflow: `.github/workflows/deploy.yml`

## How the workflow works

On every push to `main` (or a manual run from the Actions tab):
1. Check out the repository and install Node.js 22.
2. `npm ci` installs exact dependency versions from `package-lock.json`.
3. `npm test` runs the Vitest suite. A failing test stops the deployment.
4. `npm run build` typechecks with `tsc --noEmit` and builds `dist/`.
5. `actions/configure-pages`, `actions/upload-pages-artifact` and `actions/deploy-pages` publish `dist/` to GitHub Pages.

The workflow needs Pages to be enabled for the repository with **Source: GitHub Actions** (Settings → Pages → Build and deployment → Source → GitHub Actions). Permissions `pages: write` and `id-token: write` are set in the workflow.

## Local production check

```bash
npm ci
npm test
npm run build
npm run preview     # serves dist/ at http://127.0.0.1:4173
```

## Manual deployment (if Actions is unavailable)

1. Run `npm run build`.
2. Copy the contents of `dist/` to a branch or folder used by Pages (for example, a `docs/` folder on `main`) and set Settings → Pages → Source to that branch and folder.
3. Relative asset paths and hash routing mean no further configuration is needed.

The site is fully static, so it can also be hosted on Cloudflare Pages, Netlify, GitLab Pages or any web server that serves files.

## Updating content

Content lives in `src/content/`. After changing it:
1. Run `npm test` and `npx tsc --noEmit`.
2. Update `CONTENT_VERSION` in `src/content/index.ts`.
3. Update the figures in `docs/CURRICULUM_COVERAGE.md` and `docs/PROJECT_PROGRESS.md` (the in-app tracker recalculates automatically).
4. Commit and push to `main`. The workflow redeploys the site.

## Rollback

Revert the commit on `main` (or re-run an earlier successful workflow from the Actions tab). Pages updates within a minute or two.
