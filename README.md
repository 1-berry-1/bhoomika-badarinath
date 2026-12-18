# Bhoomika B, personal and academic portfolio

Built with [Astro](https://astro.build). Static, no client framework.

## Run locally
```
npm install
npm run dev
```

## Where to edit
- `src/data/site.ts`: name, links (add Instagram/YouTube here), projects, timeline, interests, co-curriculars, art list.
- `src/content/blog/*.md`: one file per post. `category` must be one of: Tech & Science, Social Theory, Fiction, Insights.
- `public/images/me.svg`: replace with your photo (portrait works best, about 4:5), then update `photo` in `site.ts`. It appears in the sidebar on every page and large on the About page. Edit the About text in `site.ts` (`about`).
- `public/images/art/` and `public/images/activity-*.svg`: replace placeholders, keep the paths in `site.ts` in sync.
- `public/cv.pdf`: compiled from `cv-source/cv.tex` (`latexmk -pdf cv.tex`).

## Deploy to GitHub Pages
1. Push this folder to a GitHub repo (branch `main`).
2. Repo Settings > Pages > Source: **GitHub Actions**.
3. If the repo is not named `<username>.github.io`, set `base: '/<repo-name>'` in `astro.config.mjs`.

- `src/content/projects/*.md`: one article per project (front matter holds period, place and links; the body is the article). The "What I’m exploring" paragraphs are `research` in `src/data/site.ts`.
