# Country Quiz Webgame (Private Project)

> React + Leaflet quiz that asks players to spell capitals (or countries), shows the country location on a map, and highlights the country's polygon if a GeoJSON file is provided.

**Status:** Private project — do not publish without permission.

## Features
- Type capitals or country names (spelling checked, fuzzy match allowed)
- Map view (Leaflet) with marker and optional GeoJSON country highlight
- Timed mode with animated progress bar (Framer Motion)
- Tailwind CSS for styling
- Fetch script to download countries.geojson
- CI workflow (build & artifact) included

## Quickstart (local)
1. Install:
   ```bash
   npm install
   ```

2. (Optional) Fetch GeoJSON of country shapes (recommended):
   ```bash
   npm run fetch-geo
   ```

3. Start dev server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```

## Deploy
### Vercel
- Connect the GitHub repo to Vercel. Vercel auto-detects Vite/React.
- Build command: `npm run build`, Output directory: `dist` (configured in `vercel.json`).

### Netlify
- Connect repo to Netlify. Set build command `npm run build` and publish directory `dist`.
- `_redirects` is included to serve `index.html` for SPA routes.

### GitHub Pages (if you decide later)
- Build locally and push the `dist` folder to `gh-pages` branch or use an action to deploy.

## CI (GitHub Actions)
- Workflow located at `.github/workflows/ci.yml`. It installs, fetches geojson (optional), lints, builds, and stores `dist` as an artifact.

## Git / Repo setup
```bash
git init
git add .
git commit -m "Initial private project - country quiz webgame"
git branch -M main
git remote add origin <your-private-repo-url>
git push -u origin main
```

## Contributing
This is a private project — follow the internal contribution guidelines. If you'd like me to open a public repo for collaboration, tell me and I'll prepare a repo skeleton and PR template.

---
