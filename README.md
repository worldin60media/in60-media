# IN 60 Media

The public website for WORLD IN 60 and the IN 60 educational video network.

## Website

A static HTML, CSS and JavaScript site, with the existing video catalog, series filters, search, and shareable video links. All site assets use relative paths, so they can work under the repository's GitHub Pages subpath.

## Publish

In repository **Settings → Pages**, select **Deploy from a branch**, then **main** and **/(root)**.

## Add an episode

1. Add the MP4 and corresponding WebP thumbnail and poster to `assets/` using a unique ID.
2. Add an entry to the `videos` array in `app.js` with its ID, category, title, description, date, duration and language.
3. For a new featured news briefing, update the hero's watch ID, date and duration in `index.html`.
4. Commit changes to `main` to trigger the next Pages deployment.

The existing site's video catalog and branding are preserved in this repository. For a growing daily video archive, consider dedicated object storage or a video hosting service later.
